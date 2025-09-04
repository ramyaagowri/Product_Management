const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "catalog-inventory-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
});

const producer = kafka.producer();

const connectProducer = async () => {
  await producer.connect();
  console.log("Kafka producer connected");
};

const emitEvent = async (topic, event) => {
  await producer.send({
    topic,
    messages: [{ value: JSON.stringify(event) }],
  });
};

module.exports = { connectProducer, emitEvent };
