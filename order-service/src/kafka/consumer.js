const { Kafka } = require("kafkajs");
const OrderService = require("../services/order.service");

const kafka = new Kafka({
  clientId: "order-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
});
const consumer = kafka.consumer({ groupId: "order-service-group" });

const connectConsumer = async () => {
  console.log("Consumer Connected");
  await consumer.connect();
  await consumer.subscribe({ topic: "inventory.result" });

  await consumer.run({
    eachMessage: async ({ message }) => {
      console.log("MEssage ============= ", message);
      const event = JSON.parse(message.value.toString());
      console.log("event ", event);
      await OrderService.processInventoryResult(event);
    },
  });

  console.log("Kafka consumer connected and listening to inventory.result");
};

module.exports = { connectConsumer };
