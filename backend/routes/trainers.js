const express = require('express');
const router = express.Router();
const Trainer = require('../models/Trainer');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get all trainers
// @route   GET /api/trainers
router.get('/', async (req, res) => {
  try {
    const trainers = await Trainer.find({});
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainers' });
  }
});

// @desc    Get single trainer
// @route   GET /api/trainers/:id
router.get('/:id', async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (trainer) {
      res.json(trainer);
    } else {
      res.status(404).json({ message: 'Trainer not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainer' });
  }
});

// @desc    Hire or dismiss a trainer
// @route   POST /api/trainers/hire/:id
router.post('/hire/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const trainerId = req.params.id;

    if (user.hiredTrainers.includes(trainerId)) {
      // Dismiss
      user.hiredTrainers = user.hiredTrainers.filter(id => id.toString() !== trainerId);
      await user.save();
      res.json({ message: 'Trainer dismissed', hired: false });
    } else {
      // Hire
      user.hiredTrainers.push(trainerId);
      await user.save();
      res.json({ message: 'Trainer hired successfully', hired: true });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating trainer status' });
  }
});

// @desc    Get hired trainers for a user
// @route   GET /api/trainers/hired
router.get('/hired', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('hiredTrainers');
    res.json(user.hiredTrainers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hired trainers' });
  }
});

module.exports = router;
