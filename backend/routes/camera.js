const express = require('express');
const router = express.Router();
const axios = require('axios');
const { protect } = require('../middleware/authMiddleware');

// @desc    Analyze progress photo
// @route   POST /api/camera/analyze-progress
router.post('/analyze-progress', protect, async (req, res) => {
  const { image } = req.body; // Expecting base64 string

  if (!image) {
    return res.status(400).json({ message: 'No image provided' });
  }

  const prompt = `
    Analyze this fitness progress photo. 
    1. Estimate the current body fat percentage based on muscle definition and visible fat.
    2. Provide 3 specific observations about the physical progress (e.g., shoulder definition, core tightness, leg vascularity).
    3. Provide a motivational tip for the next week.

    Return the analysis in the following JSON format ONLY:
    {
      "estimatedBodyFat": "Number (e.g., 18)",
      "observations": ["Observation 1", "Observation 2", "Observation 3"],
      "motivationalTip": "String"
    }
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: image.startsWith('data:') ? image : `data:image/jpeg;base64,${image}` } }
            ]
          }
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
    res.json(result);
  } catch (error) {
    console.error('AI Progress Analysis Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to analyze progress photo.' });
  }
});

// @desc    Analyze food photo
// @route   POST /api/camera/analyze-food
router.post('/analyze-food', protect, async (req, res) => {
  const { image } = req.body;

  if (!image) {
    return res.status(400).json({ message: 'No image provided' });
  }

  const prompt = `
    Analyze this food photo.
    1. Identify the dish.
    2. Estimate calories, protein, carbs, and fat per serving.
    3. Provide a health tip.

    Return the analysis in the following JSON format ONLY:
    {
      "name": "String",
      "calories": Number,
      "protein": Number,
      "carbs": Number,
      "fat": Number,
      "healthTip": "String"
    }
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              { type: 'image_url', image_url: { url: image.startsWith('data:') ? image : `data:image/jpeg;base64,${image}` } }
            ]
          }
        ],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const result = JSON.parse(response.data.choices[0].message.content);
    res.json(result);
  } catch (error) {
    console.error('AI Food Analysis Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to analyze food photo.' });
  }
});

// @desc    Analyze food via text search
// @route   POST /api/camera/search-food
router.post('/search-food', protect, async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ message: 'No search query provided' });
  }

  const prompt = `
    Analyze this food item: "${query}".
    1. Estimate calories, protein, carbs, and fat per 100g or per standard serving.
    2. Provide a health tip.

    Return the analysis in the following JSON format ONLY:
    {
      "name": "String",
      "calories": Number,
      "protein": Number,
      "carbs": Number,
      "fat": Number,
      "healthTip": "String"
    }
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-2.0-flash-001',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const result = JSON.parse(response.data.choices[0].message.content);
    res.json(result);
  } catch (error) {
    console.error('AI Food Search Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to find nutrition info.' });
  }
});

module.exports = router;
