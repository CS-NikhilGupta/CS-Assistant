const sequelize = require('./config/database');
const User = require('./models/User');

const seed = async () => {
  try {
    await sequelize.sync({ force: true }); // Reset database
    console.log('Database synced.');

    // Create Admin
    await User.create({
      username: 'admin',
      password: 'adminpassword',
      role: 'admin',
      name: 'System Admin',
    });

    console.log('Admin user created (username: admin, password: adminpassword)');
    process.exit();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
