const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Customer = require('./Customer');

const Quotation = sequelize.define('Quotation', {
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
  status: {
    type: DataTypes.STRING,
    defaultValue: 'draft', // draft, sent, converted, rejected
  },
});

Quotation.belongsTo(Customer, { foreignKey: 'customerId' });
Customer.hasMany(Quotation, { foreignKey: 'customerId' });

module.exports = Quotation;
