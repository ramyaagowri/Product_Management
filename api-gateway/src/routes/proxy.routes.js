const { createProxyMiddleware } = require("http-proxy-middleware");
const express = require("express");
const router = express.Router();

router.use(
  "/auth",
  createProxyMiddleware({ target: "http://localhost:3000", changeOrigin: true })
);

router.use(
  "/inventory",
  createProxyMiddleware({ target: "http://localhost:3001", changeOrigin: true })
);

router.use(
  "/order",
  createProxyMiddleware({
    target: "http://localhost:3002",
    onProxyReq: (proxyReq, req, res) => {
      // Forward the Authorization header
      if (req.headers["authorization"]) {
        proxyReq.setHeader("Authorization", req.headers["authorization"]); // forward token
        proxyReq.setHeader("Idempotency-Key", req.headers["idempotency-key"]); // forward key
      }
    },
    changeOrigin: true,
  })
);

module.exports = router;
