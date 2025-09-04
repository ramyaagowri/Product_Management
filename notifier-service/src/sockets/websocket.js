const { Server } = require("socket.io");
const authenticateSocket = require("../middleware/auth");

let io;

function initWebSocket(server) {
  io = new Server(server, {
    cors: { origin: "*" }, 
  });

  io.use(authenticateSocket);

  io.on("connection", (socket) => {
    const userId = socket.user.userId;

    console.log(`User ${userId} connected`);
    socket.join(`user_${userId}`);

    socket.on("disconnect", () => {
      console.log(`User ${userId} disconnected`);
    });
  });
}

function sendToUser(userId, event, payload) {
  if (io) {
    io.to(`user_${userId}`).emit(event, payload);
  }
}

module.exports = { initWebSocket, sendToUser };
