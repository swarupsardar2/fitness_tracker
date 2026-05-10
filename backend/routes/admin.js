const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Gym = require('../models/Gym');
const Trainer = require('../models/Trainer');
const { protect, admin } = require('../middleware/authMiddleware');

// Get all users
router.get('/users', protect, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

// Get all gyms
router.get('/gyms', protect, admin, async (req, res) => {
  try {
    const gyms = await Gym.find({});
    res.json(gyms);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching gyms' });
  }
});

// Add a gym
router.post('/gyms', protect, admin, async (req, res) => {
  try {
    const gym = new Gym(req.body);
    const createdGym = await gym.save();
    res.status(201).json(createdGym);
  } catch (error) {
    res.status(500).json({ message: 'Error creating gym' });
  }
});

// Get all trainers
router.get('/trainers', protect, admin, async (req, res) => {
  try {
    const trainers = await Trainer.find({});
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainers' });
  }
});

// Add a trainer
router.post('/trainers', protect, admin, async (req, res) => {
  try {
    const trainer = new Trainer(req.body);
    const createdTrainer = await trainer.save();
    res.status(201).json(createdTrainer);
  } catch (error) {
    res.status(500).json({ message: 'Error creating trainer' });
  }
});

module.exports = router;
