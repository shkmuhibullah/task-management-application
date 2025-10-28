const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = require('../models/Admin');
const Manager = require('../models/Manager');
const RegularUser = require('../models/RegularUser');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password, role } = req.body;
  try {
    let user;

    if (role === 'admin') user = await Admin.findOne({ email });
    else if (role === 'manager') user = await Manager.findOne({ email });
    else if (role === 'regular') user = await RegularUser.findOne({ email });
    else {
      user = await Admin.findOne({ email }) || await Manager.findOne({ email }) || await RegularUser.findOne({ email });
    }

    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    let modelRole = 'regular';
    if (user instanceof Admin) modelRole = 'admin';
    else if (user instanceof Manager) modelRole = 'manager';
    else modelRole = 'regular';

    const payload = { id: user._id, role: modelRole, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

    res.json({ token, role: modelRole, name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
