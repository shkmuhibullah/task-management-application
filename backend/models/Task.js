const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  creatorId: { type: mongoose.Schema.Types.ObjectId, required: true },
  creatorType: { type: String, enum: ['admin','manager','regular'], required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, refPath: 'assignedToModel', default: null },
  assignedToModel: { type: String, enum: ['managers','regularusers','admins'], default: null },
  status: { type: String, enum: ['pending','in_progress','completed'], default: 'pending' },
  dueDate: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

TaskSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Task', TaskSchema);
