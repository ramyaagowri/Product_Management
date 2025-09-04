const sequelize = require("../utils/db");
const Order = require("../models/order.model");
const OrderItem = require("../models/orderItem.model");
const Outbox = require("../models/outbox.model");
const { emitEvent } = require("../kafka/producer");
const {
  reserveStock,
} = require("../../../catalog-service/src/services/inventory.service");

class OrderService {
  static async createOrder(userId, idempotencyKey, items) {
    const existing = await Order.findOne({
      where: { idempotency_key: idempotencyKey },
    });
    if (existing) return existing;

    return sequelize.transaction(async (t) => {
      const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

      const order = await Order.create(
        {
          user_id: userId,
          total,
          idempotency_key: idempotencyKey,
          status: "PENDING",
        },
        { transaction: t }
      );
      for (const i of items) {
        console.log(i);
        await reserveStock(i.product_id, i.quantity, t);
        await OrderItem.create(
          {
            order_id: order.id,
            product_id: i.product_id,
            quantity: i.quantity,
            price: i.price,
          },
          { transaction: t }
        );
      }
      this.processInventoryResult(order.id, true, userId);

      await Outbox.create(
        {
          aggregate_type: "order",
          aggregate_id: order.id,
          event_type: "order.created",
          payload: { orderId: order.id, userId, items, total },
        },
        { transaction: t }
      );
      return order;
    });
  }

  static async processInventoryResult(orderId, success, userId) {
    // const { orderId, success } = event;
    console.log(orderId, success);
    const order = await Order.findByPk(orderId);
    if (!order) return;
    order.status = success ? "CONFIRMED" : "FAILED";
    await order.save();

    await emitEvent("order.status", {
      orderId: order.id,
      status: order.status,
      userId,
    });
  }

  static async dispatchOutbox() {
    const pending = await Outbox.findAll({ where: { status: "PENDING" } });
    console.log("Pending ", pending);
    for (const o of pending) {
      await emitEvent(o.event_type, o.payload);
      o.status = "SENT";
      await o.save();
    }
  }
}

module.exports = OrderService;
