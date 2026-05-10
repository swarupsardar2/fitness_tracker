const mongoose = require('mongoose');

const FoodLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mealType: { 
    type: String, 
    required: true,
    enum: ["breakfast", "lunch", "dinner", "morning_snack", "evening_snack"]
  },
  foodId: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodLibrary' },
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fats: { type: Number, required: true },
  fiber: { type: Number, default: 0 },
  loggedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FoodLog', FoodLogSchema);
