const express = require('express');
const router = express.Router();
const FoodLibrary = require('../models/FoodLibrary');
const FoodLog = require('../models/FoodLog');
const { protect } = require('../middleware/authMiddleware');

// Search food library
router.get('/search', protect, async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const foods = await FoodLibrary.find({
      name: { $regex: q, $options: 'i' }
    }).limit(10);
    
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get food details
router.get('/details/:id', protect, async (req, res) => {
  try {
    const food = await FoodLibrary.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Log food
router.post('/log', protect, async (req, res) => {
  try {
    const logEntry = new FoodLog(req.body);
    await logEntry.save();
    res.status(201).json(logEntry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get daily logs
router.get('/logs/:userId', protect, async (req, res) => {
  try {
    const { userId } = req.params;
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const logs = await FoodLog.find({
      userId,
      loggedAt: { $gte: startOfDay }
    });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete log
router.delete('/log/:id', protect, async (req, res) => {
  try {
    await FoodLog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Log deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
