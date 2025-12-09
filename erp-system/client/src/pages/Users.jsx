import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Modal, TextField, Grid, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const Users = () => {
  const [users, setUsers] = useState([]); // This would need a backend route to fetch users if we want to list them
  const [open, setOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '', password: '', name: '', role: 'user'
  });

  // Note: For security, we usually don't list all users with details to everyone, but for an Admin panel it's fine.
  // We haven't implemented a "get all users" endpoint yet in authController. I'll add a simple client-side list placeholder or just the add form.
  // For this step, I will focus on the "Add User" capability.

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', newUser);
      alert('User created successfully');
      handleClose();
      setNewUser({ username: '', password: '', name: '', role: 'user' });
    } catch (error) {
      console.error('Error creating user:', error);
      alert(error.response?.data?.message || 'Error creating user');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">User Management</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
          Add New User
        </Button>
      </Box>

      <Typography variant="body1">
        User listing not implemented yet. Use the button above to add new employees.
      </Typography>

      <Modal open={open} onClose={handleClose}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 500, bgcolor: 'background.paper', p: 4, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>Add New User</Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Full Name" name="name" required onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Username" name="username" required onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Password" name="password" type="password" required onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Role</InputLabel>
                  <Select
                    name="role"
                    value={newUser.role}
                    label="Role"
                    onChange={handleChange}
                  >
                    <MenuItem value="user">User</MenuItem>
                    <MenuItem value="admin">Admin</MenuItem>
                    <MenuItem value="cashier">Cashier</MenuItem>
                    <MenuItem value="manager">Manager</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" fullWidth>Create User</Button>
              </Grid>
            </Grid>
          </form>
        </Box>
      </Modal>
    </Box>
  );
};

export default Users;
