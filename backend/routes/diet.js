const express = require('express');
const router = express.Router();
const axios = require('axios');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @desc    Generate a new diet plan
// @route   POST /api/diet/generate
router.post('/generate', protect, async (req, res) => {
  const { age, gender, weight, height, dietType, goal, allergies } = req.body;

  const prompt = `
    Create a personalized daily diet chart for a ${age} year old ${gender}, weighing ${weight}kg, height ${height}cm.
    Body Weight (CRITICAL): ${weight}kg - Calculate macros precisely for this weight.
    Diet Type: ${dietType}
    Goal: ${goal}
    Allergies: ${allergies || 'None'}

    Return the plan in the following JSON format ONLY:
    {
      "planName": "String",
      "summary": "String (Scientific explanation for this weight-based plan)",
      "macros": { "protein": "String (e.g., 160g)", "carbs": "String", "fats": "String", "calories": "String" },
      "dailyMenu": [
        { "meal": "Meal Name", "time": "String", "items": ["Item 1", "Item 2"], "calories": "String" }
      ]
    }
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: 'You are an expert nutritionist. Always output pure JSON.' },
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
    await User.findByIdAndUpdate(req.user._id, { dietPlan: result });
    res.json(result);
  } catch (error) {
    console.error('AI Generation Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to generate diet plan.' });
  }
});

// @desc    Get user's current diet plan
router.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user.dietPlan);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching plan' });
  }
});

// @desc    Chat with AI Nutritionist
router.post('/chat', protect, async (req, res) => {
  const { currentPlan, message, chatHistory } = req.body;

  const systemPrompt = `
    You are an expert AI Nutritionist. You have two roles:
    1. If the user asks to modify their current diet plan (e.g., 'swap breakfast', 'less calories'), provide the updated plan in the EXACT same JSON format, AND a short message.
    2. If the user asks a general nutrition question, provide a scientific expert answer.

    RESPONSE FORMAT (JSON ONLY):
    {
      "message": "Your text response here.",
      "updatedPlan": { ... updated plan or null if not modified ... }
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
      await User.findByIdAndUpdate(req.user._id, { dietPlan: result.updatedPlan });
    }
    res.json(result);
  } catch (error) {
    console.error('AI Chat Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to connect with the AI nutritionist.' });
  }
});

module.exports = router;
