const bcrypt = require("bcrypt");
const User = require("../models/user.model.js");
const RefreshToken = require("../models/refreshToken.model");
const {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
} = require("../utils/jwt");

class AuthHelper {
  static async register(email, password) {
    const hash = await bcrypt.hash(password, 10);
    return User.create({ email, password_hash: hash });
  }

  static async login(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) throw new Error("Invalid credentials");

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) throw new Error("Invalid credentials");

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await RefreshToken.create({
      user_id: user.id,
      token: refreshToken,
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return { accessToken, refreshToken };
  }

  static async refresh(token) {
    const payload = verifyToken(token);
    if (!payload) throw new Error("Invalid token");

    const stored = await RefreshToken.findOne({ where: { token } });
    if (!stored) throw new Error("Token not found");

    if (stored.expires_at < new Date()) throw new Error("Token expired");

    const newAccessToken = generateAccessToken(payload.userId);
    return { accessToken: newAccessToken };
  }

  static async logout(token) {
    await RefreshToken.destroy({ where: { token } });
    return { message: "Logged out" };
  }
}

module.exports = AuthHelper;
