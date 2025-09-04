const {
  reserveStock,
} = require("../../../catalog-service/src/services/inventory.service");
const OrderService = require("../services/order.service");

class OrderController {
  static async createOrder(req, res) {
    try {
      console.log("User ============ ", req.user);
      const userId = req.user.userId;
      const idempotencyKey = req.headers["idempotency-key"];
      if (!idempotencyKey)
        return res.status(400).json({ error: "Idempotency-Key required" });

      const items = req.body.items;
      const order = await OrderService.createOrder(
        userId,
        idempotencyKey,
        items
      );
      // console.log("Order id", order.id);
      // await reserveStock(order.id);
      res.json(order);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}
module.exports = OrderController;
