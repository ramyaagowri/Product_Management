const express = require("express");
const router = express.Router();
const orderAuthMiddleware = require("../middleware/order.middleware.js");
const orderController = require("../controller/order.controller");

router.post("/", orderAuthMiddleware, orderController.createOrder);

module.exports = router;
