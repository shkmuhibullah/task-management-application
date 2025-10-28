const express = require('express');
const auth = require('../middleware/auth');

const Task = require('../models/Task');
const RegularUser = require('../models/RegularUser');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { title, description, assignedTo, assignedToModel, dueDate } = req.body;
    const creatorType = req.user.role;
    const creatorId = req.user.id;

    const task = new Task({
      title, description,
      creatorId, creatorType,
      assignedTo: assignedTo || null,
      assignedToModel: assignedToModel || null,
      dueDate: dueDate ? new Date(dueDate) : null
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const { status, q, dueFrom, dueTo } = req.query;
    const role = req.user.role;
    const userId = req.user.id;

    const filter = {};

    if (status) filter.status = status;
    if (q) filter.title = { $regex: q, $options: 'i' };
    if (dueFrom || dueTo) filter.dueDate = {};
    if (dueFrom) filter.dueDate.$gte = new Date(dueFrom);
    if (dueTo) filter.dueDate.$lte = new Date(dueTo);

    if (role === 'admin') {
      const tasks = await Task.find(filter).sort({ createdAt: -1 });
      return res.json(tasks);
    } else if (role === 'manager') {
      const users = await RegularUser.find({ managerId: userId }).select('_id');
      const userIds = users.map(u => u._id);
      filter.$or = [
        { creatorId: userId, creatorType: 'manager' },
        { assignedTo: { $in: userIds } },
        { assignedTo: userId, assignedToModel: 'managers' }
      ];
      const tasks = await Task.find(filter).sort({ createdAt: -1 });
      return res.json(tasks);
    } else {
      filter.$or = [
        { creatorId: userId, creatorType: 'regular' },
        { assignedTo: userId }
      ];
      const tasks = await Task.find(filter).sort({ createdAt: -1 });
      return res.json(tasks);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const t = await Task.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });

    if (req.user.role === 'admin') return res.json(t);

    if (req.user.role === 'manager') {
      const users = await RegularUser.find({ managerId: req.user.id }).select('_id');
      const userIds = users.map(u => u._id.toString());
      if (t.creatorType === 'manager' && t.creatorId.toString() === req.user.id) return res.json(t);
      if (t.assignedTo && userIds.includes(t.assignedTo.toString())) return res.json(t);
      if (t.assignedTo && t.assignedTo.toString() === req.user.id && t.assignedToModel === 'managers') return res.json(t);
      return res.status(403).json({ message: 'Forbidden' });
    }

    if (req.user.role === 'regular') {
      if ((t.creatorType === 'regular' && t.creatorId.toString() === req.user.id) || (t.assignedTo && t.assignedTo.toString() === req.user.id)) {
        return res.json(t);
      }
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.status(403).json({ message: 'Forbidden' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const t = await Task.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });

    const role = req.user.role;
    const userId = req.user.id;

    let allowed = false;
    if (role === 'admin') allowed = true;
    if (t.creatorId.toString() === userId) allowed = true;
    if (t.assignedTo && t.assignedTo.toString() === userId) allowed = true;

    if (!allowed && role === 'manager') {
      const users = await RegularUser.find({ managerId: userId }).select('_id');
      const userIds = users.map(u => u._id.toString());
      if (t.assignedTo && userIds.includes(t.assignedTo.toString())) allowed = true;
    }

    if (!allowed) return res.status(403).json({ message: 'Forbidden' });

    Object.assign(t, req.body, { updatedAt: new Date() });
    await t.save();
    res.json(t);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const t = await Task.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });

    const role = req.user.role;
    const userId = req.user.id;
    let allowed = false;
    if (role === 'admin') allowed = true;
    if (t.creatorId.toString() === userId) allowed = true;

    if (!allowed) return res.status(403).json({ message: 'Forbidden' });

    await t.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
