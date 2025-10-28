const mongoose = require('mongoose');

const RegularUserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  managerId: { type: mongoose.Schema.Types.ObjectId, ref: 'managers', default: null }
}, { collection: 'regularusers' });

module.exports = mongoose.model('RegularUser', RegularUserSchema);
