const express = require("express");
const router = express.Router();
const authControllers = require("../controller/auth.controller");

router.post("/register", authControllers.registerUser);
router.post("/login", authControllers.loginUser);
router.post("/refresh", authControllers.refreshToken);
router.post("/logout", authControllers.logoutUser);

module.exports = router;
