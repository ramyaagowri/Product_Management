const jwt = require("jsonwebtoken");

function authenticateSocket(socket, next) {
  try {
    const token =
      socket.handshake.auth?.token ||
      socket.handshake.headers["authorization"]?.split(" ")[1];
    if (!token) return next(new Error("Authentication error: Missing token"));

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = payload; 
    next();
  } catch (err) {
    next(new Error("Authentication error: Invalid token"));
  }
}

module.exports = authenticateSocket;
