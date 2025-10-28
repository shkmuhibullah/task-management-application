const mongoose = require('mongoose');

const ManagerSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String
}, { collection: 'managers' });

module.exports = mongoose.model('Manager', ManagerSchema);
