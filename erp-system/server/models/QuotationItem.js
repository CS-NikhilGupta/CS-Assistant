const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Quotation = require('./Quotation');
const Product = require('./Product');

const QuotationItem = sequelize.define('QuotationItem', {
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

QuotationItem.belongsTo(Quotation, { foreignKey: 'quotationId' });
Quotation.hasMany(QuotationItem, { foreignKey: 'quotationId' });

QuotationItem.belongsTo(Product, { foreignKey: 'productId' });

module.exports = QuotationItem;
