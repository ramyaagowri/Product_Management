const redis = require("../utils/redis");

const RATE_LIMIT_WINDOW = 60; 
const MAX_REQUESTS = 20; 

async function rateLimiter(req, res, next) {
  console.log("res id ========= ", req.user);
  const key = req.user ? `rate:${req.user.userId}` : `rate:guest:${req.ip}`;
  const current = await redis.incr(key);

  if (current === 1) {
    await redis.expire(key, RATE_LIMIT_WINDOW);
  }

  if (current > MAX_REQUESTS) {
    return res.status(429).json({ error: "Too many requests, slow down." });
  }

  next();
}

module.exports = rateLimiter;
