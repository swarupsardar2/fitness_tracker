const express = require('express');
const router = express.Router();
const Gym = require('../models/Gym');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get all gyms
// @route   GET /api/gyms
router.get('/', async (req, res) => {
  try {
    const gyms = await Gym.find({});
    res.json(gyms);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching gyms' });
  }
});

// @desc    Get saved gyms for a user
// @route   GET /api/gyms/saved
router.get('/saved', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('savedGyms');
    res.json(user.savedGyms);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching saved gyms' });
  }
});

// @desc    Get single gym
// @route   GET /api/gyms/:id
router.get('/:id', async (req, res) => {
  try {
    const gym = await Gym.findById(req.params.id);
    if (gym) {
      res.json(gym);
    } else {
      res.status(404).json({ message: 'Gym not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching gym' });
  }
});

// @desc    Save or unsave a gym
// @route   POST /api/gyms/save/:id
router.post('/save/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const gymId = req.params.id;

    if (user.savedGyms.includes(gymId)) {
      // Unsave
      user.savedGyms = user.savedGyms.filter(id => id.toString() !== gymId);
      await user.save();
      res.json({ message: 'Gym removed from favorites', saved: false });
    } else {
      // Save
      user.savedGyms.push(gymId);
      await user.save();
      res.json({ message: 'Gym saved to favorites', saved: true });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating saved gyms' });
  }
});



module.exports = router;
