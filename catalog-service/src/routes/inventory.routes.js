const express = require("express");
const router = express.Router();
const inventoryController = require("../controller/controller");

router.get("/products", inventoryController.listProducts);
router.post("/products", inventoryController.addProduct);
router.put("/stock/:productId", inventoryController.updateStock);
// router.post("/stock/reserve", inventoryController.reserveStock);

module.exports = router;
