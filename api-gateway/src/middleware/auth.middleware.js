const { verifyAccessToken } = require("../utils/jwt");

function authMiddleware(req, res, next) {
  if (req.path.startsWith("/auth")) {
    // Allow auth routes without JWT
    return next();
  }

  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({ error: "Missing Authorization header" });
  console.log("Came inside");
  const token = authHeader.split(" ")[1];
  const payload = verifyAccessToken(token);
  if (!payload)
    return res.status(401).json({ error: "Invalid or expired token" });
  console.log("Payload ============================= ", payload);
  req.user = payload; // attach decoded user
  next();
}

module.exports = authMiddleware;
