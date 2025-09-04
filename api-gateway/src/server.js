const express = require("express");
const app = express();
const dotenv = require("dotenv");
const proxyRoutes = require("./routes/proxy.routes");
const rateLimiter = require("./middleware/rateLimiter");
const authMiddleware = require("./middleware/auth.middleware");
dotenv.config();

const PORT = process.env.PORT || 3003;
app.use(express.json());
app.use(authMiddleware); 
app.use(rateLimiter); 
app.use("/", proxyRoutes);
app.listen(PORT, () => {
  console.log("Listening to port ", PORT);
});
