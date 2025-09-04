require("dotenv").config();
const express = require("express");
const http = require("http");
const { initWebSocket } = require("./sockets/websocket");
const { connectConsumer } = require("./kafka/consumer");

const app = express();
const server = http.createServer(app);

initWebSocket(server);

app.get("/", (req, res) => res.send("Notifier service running"));

connectConsumer();
const PORT = process.env.PORT || 3004;
server.listen(PORT, () => {
  console.log("Notifier service running on port", PORT);
});
