const express = require("express");
const app = express();
const dotenv = require("dotenv");
const OrderRoutes = require("./routes/order.routes");
const { connectProducer } = require("./kafka/producer");
const { connectConsumer } = require("./kafka/consumer");
const OrderService = require("./services/order.service");
const sequelize = require("./utils/db");

dotenv.config();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use("/order", OrderRoutes);
sequelize.sync().then(async () => {
  await connectProducer();
  connectConsumer().catch((err) => {
    console.error("Failed to connect Kafka consumer:", err);
  });

  // Dispatch outbox every 5 seconds
  setInterval(() => {
    console.log("Dispatch");
    OrderService.dispatchOutbox();
  }, 5000);

  app.listen(PORT, () => {
    console.log("Listening to PORT ", PORT);
  });
});
