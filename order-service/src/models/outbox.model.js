const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db");

const Outbox = sequelize.define(
  "Outbox",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    aggregate_type: { type: DataTypes.STRING, allowNull: false },
    aggregate_id: { type: DataTypes.UUID, allowNull: false },
    event_type: { type: DataTypes.STRING, allowNull: false },
    payload: { type: DataTypes.JSONB, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: "PENDING" },
  },
  { tableName: "outbox", timestamps: true }
);

module.exports = Outbox;
