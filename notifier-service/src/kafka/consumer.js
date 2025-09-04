const { Kafka } = require("kafkajs");
const { sendToUser } = require("../sockets/websocket");

const kafka = new Kafka({
  clientId: "notifier-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
});
const consumer = kafka.consumer({ groupId: "notifier-service-group" });

async function connectConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: "order.status" });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const event = JSON.parse(message.value.toString());

      const { userId, orderId, status } = event;

      console.log(
        `Notifier: sending notification to user ${userId} for order ${orderId} with status ${status}`
      );

      if (event.userId) {
        sendToUser(event.userId, "order.update", event);
      }
    },
  });

  console.log("Kafka consumer connected (listening to order.status)");
}

module.exports = { connectConsumer };
