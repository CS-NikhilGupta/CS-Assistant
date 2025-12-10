const sequelize = require('./config/database');
const Product = require('./models/Product');
const Customer = require('./models/Customer');
const User = require('./models/User');

const seedData = async () => {
  try {
    // 1. Seed Users
    const userCount = await User.count();
    if (userCount === 0) {
      await User.create({
        username: 'admin',
        password: 'adminpassword', // Will be hashed by hooks
        role: 'admin',
        name: 'System Admin',
      });
      console.log('Admin user seeded: admin / adminpassword');
    }

    // 2. Seed Products
    const productCount = await Product.count();
    if (productCount === 0) {
      await Product.bulkCreate([
        { sku: 'LP001', name: 'Laptop Pro', description: 'High performance laptop', price: 1200.00, stock: 50, category: 'Electronics' },
        { sku: 'SP001', name: 'Smartphone X', description: 'Latest model', price: 800.00, stock: 100, category: 'Electronics' },
        { sku: 'HD001', name: 'Headphones', description: 'Noise cancelling', price: 150.00, stock: 200, category: 'Accessories' },
        { sku: 'KB001', name: 'Mechanical Keyboard', description: 'Clicky switches', price: 100.00, stock: 75, category: 'Accessories' },
        { sku: 'MS001', name: 'Wireless Mouse', description: 'Ergonomic design', price: 50.00, stock: 150, category: 'Accessories' },
      ]);
      console.log('Products seeded.');
    }

    // 3. Seed Customers
    const customerCount = await Customer.count();
    if (customerCount === 0) {
      await Customer.bulkCreate([
        { name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', address: '123 Main St' },
        { name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210', address: '456 Oak Ave' },
        { name: 'Acme Corp', email: 'contact@acme.com', phone: '555-555-5555', address: '789 Business Rd' },
      ]);
      console.log('Customers seeded.');
    }

  } catch (error) {
    console.error('Seeding error:', error);
  }
};

module.exports = seedData;
