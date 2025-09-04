const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const verifyAccessToken = (token) => {
  try {
    console.log(
      "Verfies from api gateway ",
      jwt.verify(token, process.env.JWT_SECRET)
    );
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return null;
  }
};

module.exports = { verifyAccessToken };
