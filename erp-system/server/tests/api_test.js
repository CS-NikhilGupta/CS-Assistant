const axios = require('axios');
const assert = require('assert');

const API_URL = 'http://localhost:5000/api';
let token;

async function runTests() {
  console.log('Starting Backend API Tests...');

  try {
    // 1. Auth Login
    console.log('Testing Login...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      username: 'admin',
      password: 'adminpassword'
    });
    token = loginRes.data.token;
    assert.ok(token, 'Token should be received');
    console.log('✓ Login Successful');

    // Headers for authenticated requests
    const config = { headers: { Authorization: `Bearer ${token}` } };

    // 2. Fetch Products
    console.log('Testing Fetch Products...');
    const prodRes = await axios.get(`${API_URL}/products`, config);
    assert.ok(Array.isArray(prodRes.data), 'Products should be an array');
    assert.ok(prodRes.data.length > 0, 'Should have seeded products');
    console.log('✓ Fetch Products Successful');

    // 3. Create Customer
    console.log('Testing Create Customer...');
    const newCustomer = {
      name: 'Test Customer',
      email: 'test@test.com',
      phone: '111-222-3333',
      address: 'Test Address'
    };
    const custRes = await axios.post(`${API_URL}/customers`, newCustomer, config);
    assert.strictEqual(custRes.data.name, newCustomer.name);
    const customerId = custRes.data.id;
    console.log('✓ Create Customer Successful');

    // 4. Create Quotation
    console.log('Testing Create Quotation...');
    const product = prodRes.data[0];
    const quotePayload = {
      customerId: customerId,
      items: [{ productId: product.id, quantity: 2 }]
    };
    const quoteRes = await axios.post(`${API_URL}/quotations`, quotePayload, config);
    assert.strictEqual(quoteRes.data.customerId, customerId);
    assert.strictEqual(parseFloat(quoteRes.data.totalAmount), product.price * 2);
    console.log('✓ Create Quotation Successful');

    // 5. Create Sale
    console.log('Testing Create Sale...');
    const salePayload = {
      customerId: customerId,
      paymentMethod: 'cash',
      items: [{ productId: product.id, quantity: 1 }]
    };
    const initialStock = product.stock;
    const saleRes = await axios.post(`${API_URL}/sales`, salePayload, config);
    assert.strictEqual(saleRes.data.customerId, customerId);

    // Check stock update
    const updatedProdRes = await axios.get(`${API_URL}/products/${product.id}`, config);
    assert.strictEqual(updatedProdRes.data.stock, initialStock - 1);
    console.log('✓ Create Sale & Stock Update Successful');

    console.log('\nAll Backend Tests Passed!');

  } catch (error) {
    console.error('Test Failed:', error.response ? error.response.data : error.message);
    process.exit(1);
  }
}

runTests();
