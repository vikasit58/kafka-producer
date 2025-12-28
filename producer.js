require("dotenv").config();
const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: process.env.KAFKA_CLIENT_ID,
  brokers: process.env.KAFKA_BROKERS.split(","),
});

const producer = kafka.producer();

async function run() {
  await producer.connect();

  await producer.send({
    topic: process.env.KAFKA_TOPIC,
    messages: [
      {
        key: "order-2",
        value: JSON.stringify({
          orderId: 2,
          status: "CREATED"
        })
      }
    ]
  });

  console.log("Message sent");

  await producer.disconnect();
}

run().catch(console.error);
