const express = require('express');
const bcrypt = require('bcryptjs');
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');

const Admin = require('../models/Admin');
const Manager = require('../models/Manager');
const RegularUser = require('../models/RegularUser');

const router = express.Router();

router.post('/', auth, rbac(['admin']), async (req, res) => {
  const { name, email, password, role, managerId } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    if (role === 'manager') {
      const m = new Manager({ name, email, password: hashed });
      await m.save();
      return res.json({ message: 'Manager created', user: { id: m._id, name, email } });
    } else if (role === 'regular') {
      const u = new RegularUser({ name, email, password: hashed, managerId: managerId || null });
      await u.save();
      return res.json({ message: 'Regular user created', user: { id: u._id, name, email } });
    } else {
      return res.status(400).json({ message: 'Invalid role' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/', auth, rbac(['admin']), async (req, res) => {
  const { role } = req.query;
  try {
    if (role === 'admin') {
      const admins = await Admin.find({}, '-password');
      return res.json(admins);
    } else if (role === 'manager') {
      const managers = await Manager.find({}, '-password');
      return res.json(managers);
    } else if (role === 'regular') {
      const users = await RegularUser.find({}, '-password');
      return res.json(users);
    } else {
      const [admins, managers, users] = await Promise.all([
        Admin.find({}, '-password'),
        Manager.find({}, '-password'),
        RegularUser.find({}, '-password')
      ]);
      return res.json({ admins, managers, users });
    }
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:role/:id', auth, rbac(['admin']), async (req, res) => {
  const { role, id } = req.params;
  const updates = req.body;
  try {
    if (role === 'manager') {
      const m = await Manager.findByIdAndUpdate(id, updates, { new: true, select: '-password' });
      return res.json(m);
    } else if (role === 'regular') {
      const u = await RegularUser.findByIdAndUpdate(id, updates, { new: true, select: '-password' });
      return res.json(u);
    } else return res.status(400).json({ message: 'Invalid role' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
