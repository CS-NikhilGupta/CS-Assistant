import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Modal, TextField, Grid, Autocomplete, IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

const Quotations = () => {
  const [quotations, setQuotations] = useState([]);
  const [open, setOpen] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]); // { product, quantity }

  const fetchQuotations = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/quotations');
      setQuotations(res.data);
    } catch (error) {
      console.error('Error fetching quotations:', error);
    }
  };

  const fetchData = async () => {
    try {
      const [custRes, prodRes] = await Promise.all([
        axios.get('http://localhost:5000/api/customers'),
        axios.get('http://localhost:5000/api/products')
      ]);
      setCustomers(custRes.data);
      setProducts(prodRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchQuotations();
    fetchData();
  }, []);

  const handleOpen = () => {
    setSelectedCustomer(null);
    setSelectedItems([]);
    setOpen(true);
  };
  const handleClose = () => setOpen(false);

  const handleAddItem = () => {
    setSelectedItems([...selectedItems, { product: null, quantity: 1 }]);
  };

  const handleRemoveItem = (index) => {
    const newItems = [...selectedItems];
    newItems.splice(index, 1);
    setSelectedItems(newItems);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...selectedItems];
    newItems[index][field] = value;
    setSelectedItems(newItems);
  };

  const calculateTotal = () => {
    return selectedItems.reduce((sum, item) => {
      if (item.product) {
        return sum + (item.product.price * item.quantity);
      }
      return sum;
    }, 0).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCustomer) {
      alert('Please select a customer');
      return;
    }
    if (selectedItems.length === 0 || selectedItems.some(i => !i.product)) {
      alert('Please add valid items');
      return;
    }

    const payload = {
      customerId: selectedCustomer.id,
      items: selectedItems.map(i => ({
        productId: i.product.id,
        quantity: parseInt(i.quantity)
      }))
    };

    try {
      await axios.post('http://localhost:5000/api/quotations', payload);
      fetchQuotations();
      handleClose();
    } catch (error) {
      console.error('Error creating quotation:', error);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Quotations</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
          New Quotation
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Total Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {quotations.map((quote) => (
              <TableRow key={quote.id}>
                <TableCell>#{quote.id}</TableCell>
                <TableCell>{quote.Customer?.name}</TableCell>
                <TableCell>${quote.totalAmount}</TableCell>
                <TableCell>{quote.status}</TableCell>
                <TableCell>{new Date(quote.createdAt).toLocaleDateString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Modal open={open} onClose={handleClose}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 800, bgcolor: 'background.paper', p: 4, borderRadius: 2, maxHeight: '90vh', overflowY: 'auto' }}>
          <Typography variant="h6" gutterBottom>Create New Quotation</Typography>

          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12}>
              <Autocomplete
                options={customers}
                getOptionLabel={(option) => option.name}
                value={selectedCustomer}
                onChange={(event, newValue) => setSelectedCustomer(newValue)}
                renderInput={(params) => <TextField {...params} label="Select Customer" />}
              />
            </Grid>
          </Grid>

          <Typography variant="subtitle1" gutterBottom>Items</Typography>
          {selectedItems.map((item, index) => (
            <Grid container spacing={2} key={index} alignItems="center" sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Autocomplete
                  options={products}
                  getOptionLabel={(option) => `${option.name} ($${option.price})`}
                  value={item.product}
                  onChange={(event, newValue) => handleItemChange(index, 'product', newValue)}
                  renderInput={(params) => <TextField {...params} label="Product" size="small" />}
                />
              </Grid>
              <Grid item xs={3}>
                <TextField
                  label="Qty"
                  type="number"
                  size="small"
                  value={item.quantity}
                  onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                  InputProps={{ inputProps: { min: 1 } }}
                />
              </Grid>
              <Grid item xs={2}>
                 <Typography>
                   ${item.product ? (item.product.price * item.quantity).toFixed(2) : '0.00'}
                 </Typography>
              </Grid>
              <Grid item xs={1}>
                <IconButton onClick={() => handleRemoveItem(index)} color="error">
                  <DeleteIcon />
                </IconButton>
              </Grid>
            </Grid>
          ))}

          <Button startIcon={<AddIcon />} onClick={handleAddItem} sx={{ mb: 2 }}>
            Add Item
          </Button>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <Typography variant="h6">Total: ${calculateTotal()}</Typography>
          </Box>

          <Button variant="contained" fullWidth onClick={handleSubmit}>Create Quotation</Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default Quotations;
