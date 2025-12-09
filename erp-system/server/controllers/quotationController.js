const Quotation = require('../models/Quotation');
const QuotationItem = require('../models/QuotationItem');
const Product = require('../models/Product');
const Customer = require('../models/Customer');

exports.getAllQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.findAll({
      include: [Customer, { model: QuotationItem, include: [Product] }]
    });
    res.json(quotations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quotations', error: error.message });
  }
};

exports.createQuotation = async (req, res) => {
  try {
    const { customerId, items } = req.body; // items: [{ productId, quantity }]

    // Calculate total amount
    let totalAmount = 0;
    const itemsToCreate = [];

    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product) return res.status(404).json({ message: `Product ${item.productId} not found` });

      const unitPrice = product.price;
      const quantity = item.quantity;
      totalAmount += unitPrice * quantity;

      itemsToCreate.push({
        productId: item.productId,
        quantity: quantity,
        unitPrice: unitPrice
      });
    }

    const quotation = await Quotation.create({
      customerId,
      totalAmount
    });

    for (const item of itemsToCreate) {
      await QuotationItem.create({
        quotationId: quotation.id,
        ...item
      });
    }

    const createdQuotation = await Quotation.findByPk(quotation.id, {
      include: [Customer, { model: QuotationItem, include: [Product] }]
    });

    res.status(201).json(createdQuotation);
  } catch (error) {
    res.status(500).json({ message: 'Error creating quotation', error: error.message });
  }
};
