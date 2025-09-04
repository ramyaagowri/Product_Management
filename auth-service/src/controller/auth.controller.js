const AuthHelper = require("../services/auth.service");

class AuthService {
  static async registerUser(req, res) {
    const { email, password } = req.body;
    const user = await AuthHelper.register(email, password);
    res.json({ id: user.id, email: user.email });
  }
  catch(err) {
    res.status(400).json({ error: err.message });
  }
  static async loginUser(req, res) {
    try {
      const { email, password } = req.body;
      const tokens = await AuthHelper.login(email, password);
      res.json(tokens);
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  }
  static async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      const token = await AuthHelper.refresh(refreshToken);
      res.json(token);
    } catch (err) {
      res.status(401).json({ error: err.message });
    }
  }
  static async logoutUser(req, res) {
    try {
      const { refreshToken } = req.body;
      await AuthHelper.logout(refreshToken);
      res.json({ message: "Logged out successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}

module.exports = AuthService;
