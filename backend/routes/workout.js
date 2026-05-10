const express = require('express');
const router = express.Router();
const axios = require('axios');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @desc    Generate a new workout plan
// @route   POST /api/workout/generate
router.post('/generate', protect, async (req, res) => {
  const { age, gender, weight, height, experienceLevel, goal, trainingDays, equipment } = req.body;

  const prompt = `
    Create a personalized workout plan for a ${age} year old ${gender}, weighing ${weight}kg, height ${height}cm.
    Experience Level: ${experienceLevel}
    Goal: ${goal}
    Training Days: ${trainingDays} days/week
    Equipment Available: ${equipment}

    Return the plan in the following JSON format ONLY:
    {
      "planName": "String",
      "summary": "String (Brief overview of the strategy)",
      "goal": "String",
      "weeklySchedule": [
        {
          "day": "String (e.g., Monday)",
          "focus": "String (e.g., Chest & Triceps)",
          "exercises": [
            { "name": "String", "sets": "String", "reps": "String", "rest": "String", "instructions": ["Step 1", "Step 2"] }
          ],
          "tips": ["String"]
        }
      ]
    }
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: 'You are an expert fitness coach. Always output pure JSON.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ironforge.fitness',
          'X-Title': 'IronForge Fitness'
        }
      }
    );

    const result = JSON.parse(response.data.choices[0].message.content);
    
    // Save the plan to the user profile
    await User.findByIdAndUpdate(req.user._id, { workoutPlan: result });

    res.json(result);
  } catch (error) {
    console.error('AI Generation Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to generate workout plan.' });
  }
});

// @desc    Get user's current workout plan
// @route   GET /api/workout
router.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user.workoutPlan);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching plan' });
  }
});

// @desc    Chat with AI coach and potentially modify the plan
// @route   POST /api/workout/chat
router.post('/chat', protect, async (req, res) => {
  const { currentPlan, message, chatHistory } = req.body;

  const systemPrompt = `
    You are an expert Fitness Coach. You have two roles:
    1. If the user asks to modify their current workout plan (e.g., 'swap exercises', 'change reps', 'make it harder'), you MUST provide the updated plan in the EXACT same JSON format as the original, AND a short message explaining the change.
    2. If the user asks a general fitness question (e.g., 'how to squat?', 'is cardio good?'), provide a detailed expert answer.

    RESPONSE FORMAT (JSON ONLY):
    {
      "message": "Your text response here.",
      "updatedPlan": { ... the updated plan or null if not modified ... }
    }

    CURRENT PLAN:
    ${JSON.stringify(currentPlan)}
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          ...chatHistory,
          { role: 'user', content: message }
        ],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://ironforge.fitness',
          'X-Title': 'IronForge Fitness'
        }
      }
    );

    const result = JSON.parse(response.data.choices[0].message.content);
    
    if (result.updatedPlan) {
      await User.findByIdAndUpdate(req.user._id, { workoutPlan: result.updatedPlan });
    }

    res.json(result);
  } catch (error) {
    console.error('AI Chat Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to connect with the AI coach.' });
  }
});

module.exports = router;
