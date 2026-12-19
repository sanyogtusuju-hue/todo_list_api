const express = require('express');
const Task = require('../models/Task');
const protect = require('../middleware/auth');

const router = express.Router();
router.use(protect);

const ALLOWED = ['title', 'description', 'dueDate', 'isCompleted'];
const pick = (body) => Object.fromEntries(Object.entries(body).filter(([k]) => ALLOWED.includes(k)));

// Read all tasks that belong to the signed-in user
router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ isCompleted: 1, dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (err) { next(err); }
});

// Create
router.post('/', async (req, res, next) => {
  try {
    const task = await Task.create({ ...pick(req.body), user: req.user._id });
    res.status(201).json(task);
  } catch (err) { next(err); }
});

// Read one
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) { next(err); }
});

// Update (PUT and PATCH share one handler so the UI can send partial changes)
const update = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      pick(req.body),
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) { next(err); }
};
router.put('/:id', update);
router.patch('/:id', update);

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted', id: task._id });
  } catch (err) { next(err); }
});

module.exports = router;
