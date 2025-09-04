const InventoryService = require("../services/inventory.service");

class InventoryController {
  static async listProducts(req, res) {
    try {
      const products = await InventoryService.listProducts();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
  static async addProduct(req, res) {
    try {
      const { name, description, price, quantity } = req.body;
      const product = await InventoryService.addProduct({
        name,
        description,
        price,
        quantity,
      });
      res.json(product);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
  static async updateStock(req, res) {
    try {
      const { productId } = req.params;
      const { quantity } = req.body;
      const stock = await InventoryService.updateStock(productId, quantity);
      res.json(stock);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

module.exports = InventoryController;
