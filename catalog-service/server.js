const express = require("express");
const app = express();
const dotenv = require("dotenv");
const InventoryRoutes = require("./src/routes/inventory.routes.js");
const { connectProducer } = require("./src/kafka/producer");
const sequelize = require("./src/utils/db.js");
dotenv.config();
const PORT = process.env.PORT || 3001;
app.use(express.json());

app.use("/inventory", InventoryRoutes);
sequelize.sync().then(async () => {
  await connectProducer();
  app.listen(PORT || 3001, () => {
    console.log("Catalog & Inventory service running on port ", PORT);
  });
});
