const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db");
const Product = require("./product.model");

const Stock = sequelize.define(
  "Stock",
  {
    product_id: {
      type: DataTypes.UUID,
      primaryKey: true,
      references: { model: "products", key: "id" },
    },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    version: { type: DataTypes.INTEGER, defaultValue: 0 }, 
  },
  {
    tableName: "stock",
    timestamps: true,
  }
);

Product.hasOne(Stock, { foreignKey: "product_id" });
Stock.belongsTo(Product, { foreignKey: "product_id" });

module.exports = Stock;
