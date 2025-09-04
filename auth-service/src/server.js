const express = require("express");
const app = express();
const dotenv = require("dotenv");
const AuthRoutes = require("./routes/auth.routes");
const sequelize = require("./utils/db");
dotenv.config();
app.use(express.json());
app.use("/auth", AuthRoutes);
sequelize
  .sync() 
  .then(() => {
    console.log("Database connected & models synced");
  });
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Listening to port", PORT);
});
