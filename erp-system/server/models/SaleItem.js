const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Sale = require('./Sale');
const Product = require('./Product');

const SaleItem = sequelize.define('SaleItem', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
});

SaleItem.belongsTo(Sale, { foreignKey: 'saleId' });
Sale.hasMany(SaleItem, { foreignKey: 'saleId' });

SaleItem.belongsTo(Product, { foreignKey: 'productId' });

module.exports = SaleItem;
