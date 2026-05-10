const mongoose = require('mongoose');

const FoodLibrarySchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  category: { type: String, required: true },
  baseQuantity: { type: Number, default: 100 },
  unit: { type: String, default: 'g' },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fats: { type: Number, required: true },
  fiber: { type: Number, default: 0 },
  imageUrl: { type: String, default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c' }
});

module.exports = mongoose.model('FoodLibrary', FoodLibrarySchema);
