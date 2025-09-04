const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db");

const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: { type: DataTypes.UUID, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: "PENDING" },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    idempotency_key: { type: DataTypes.STRING, unique: true, allowNull: false },
  },
  { tableName: "orders", timestamps: true }
);

module.exports = Order;
