const Sale = require('../models/Sale');
const SaleItem = require('../models/SaleItem');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const sequelize = require('../config/database');

exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.findAll({
      include: [Customer, { model: SaleItem, include: [Product] }]
    });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching sales', error: error.message });
  }
};

exports.createSale = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { customerId, items, paymentMethod } = req.body; // items: [{ productId, quantity }]

    let totalAmount = 0;
    const itemsToCreate = [];

    // Verify stock and calculate total
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product) {
        await t.rollback();
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        await t.rollback();
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }

      const unitPrice = product.price;
      const quantity = item.quantity;
      totalAmount += unitPrice * quantity;

      itemsToCreate.push({
        productId: item.productId,
        quantity: quantity,
        unitPrice: unitPrice,
        productInstance: product // Keep reference for stock update
      });
    }

    // Create Sale
    const sale = await Sale.create({
      customerId,
      totalAmount,
      paymentMethod
    }, { transaction: t });

    // Create Items and Update Stock
    for (const item of itemsToCreate) {
      await SaleItem.create({
        saleId: sale.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice
      }, { transaction: t });

      await item.productInstance.update({
        stock: item.productInstance.stock - item.quantity
      }, { transaction: t });
    }

    await t.commit();

    const createdSale = await Sale.findByPk(sale.id, {
      include: [Customer, { model: SaleItem, include: [Product] }]
    });

    res.status(201).json(createdSale);

  } catch (error) {
    await t.rollback();
    res.status(500).json({ message: 'Error creating sale', error: error.message });
  }
};
