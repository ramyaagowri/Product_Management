const { verifyAccessToken } = require("../../../api-gateway/src/utils/jwt");

// order-service middleware
function orderAuthMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  console.log("Auth header ", authHeader);
  if (!authHeader)
    return res.status(401).json({ error: "Missing Authorization header" });

  const token = authHeader.split(" ")[1];
  const payload = verifyAccessToken(token);
  if (!payload)
    return res.status(401).json({ error: "Invalid or expired token" });

  req.user = payload; // attached decoded user inside order service
  next();
}

module.exports = orderAuthMiddleware;
