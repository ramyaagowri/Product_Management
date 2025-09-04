const sequelize = require("../utils/db");
const Product = require("../models/product.model");
const Stock = require("../models/stock.model");
const { emitEvent } = require("../kafka/producer");

class InventoryService {
  static async listProducts() {
    return Product.findAll({ include: Stock });
  }

  static async addProduct({ name, description, price, quantity }) {
    return sequelize.transaction(async (t) => {
      const product = await Product.create(
        { name, description, price },
        { transaction: t }
      );
      await Stock.create(
        { product_id: product.id, quantity, version: 0 },
        { transaction: t }
      );
      return product;
    });
  }

  static async updateStock(productId, quantity) {
    const stock = await Stock.findByPk(productId);
    if (!stock) throw new Error("Product not found");

    stock.quantity = quantity;
    stock.version += 1;
    await stock.save();
    return stock;
  }

  // static async reserveStock(orderId, productId, qty, transaction) {
  //   // Use the passed transaction, don't create a new one
  //   const stock = await Stock.findOne({
  //     where: { product_id: productId },
  //     lock: transaction.LOCK.UPDATE,
  //     transaction,
  //   });

  //   if (!stock) throw new Error("Product not found");

  //   if (stock.quantity < qty) {
  //     // Return info instead of emitting inside transaction
  //     return {
  //       success: false,
  //       orderId,
  //       productId,
  //       reason: "Insufficient stock",
  //     };
  //   }

  //   stock.quantity -= qty;
  //   stock.version += 1;
  //   await stock.save({ transaction });

  //   return {
  //     success: true,
  //     orderId,
  //     productId,
  //     reserved: qty,
  //   };
  // }
  static async reserveStock(productId, qty, t) {
    console.log("Inside ");
    const stock = await Stock.findOne({
      where: { product_id: productId },
      lock: t.LOCK.UPDATE,
      transaction: t,
    });
    if (!stock) throw new Error("Product not found");
    if (stock.quantity < qty) {
      throw new Error("Insufficient stock");
    }
    stock.quantity -= qty;
    stock.version += 1;
    await stock.save({ transaction: t });
    console.log("Product ID ", { productId, success: true, reserved: qty });

    return stock;
  }
}

module.exports = InventoryService;
