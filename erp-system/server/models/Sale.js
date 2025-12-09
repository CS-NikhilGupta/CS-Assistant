const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Customer = require('./Customer');

const Sale = sequelize.define('Sale', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
  },
  paymentMethod: {
    type: DataTypes.STRING, // cash, card, online
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'completed', // completed, refunded
  },
});

Sale.belongsTo(Customer, { foreignKey: 'customerId' });
Customer.hasMany(Sale, { foreignKey: 'customerId' });

module.exports = Sale;
