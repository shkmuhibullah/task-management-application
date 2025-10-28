require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  const existing = await Admin.findOne({ email: 'mohibullahshk@gmail.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit(0);
  }
  const hashed = await bcrypt.hash('Admin@123', 10);
  const a = new Admin({ name: 'System Admin', email: 'mohibullahshk@gmail.com', password: hashed });
  await a.save();
  console.log('Admin created: mohibullahshk@gmail.com / Admin@123');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
