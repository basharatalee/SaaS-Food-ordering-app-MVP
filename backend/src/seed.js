require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

const run = async () => {
  await connectDB();
  const adminEmail = 'admin@example.com';
  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }
  const hashed = await bcrypt.hash('Admin123!', 10);
  const admin = await User.create({
    name: 'Admin',
    email: adminEmail,
    password: hashed,
    role: 'admin'
  });
  console.log('Created admin:', admin.email);
  process.exit(0);
};

run().catch(err => {
  console.error(err);
  process.exit(1);
});
