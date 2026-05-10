require('dotenv').config();
const mongoose = require('mongoose');
const FoodLibrary = require('./models/FoodLibrary');

const seedFoods = [
  { name: 'Tea', category: 'Beverage', calories: 2, protein: 0.1, carbs: 0.3, fats: 0, fiber: 0, unit: 'cup', baseQuantity: 1 },
  { name: 'Milk Tea', category: 'Beverage', calories: 120, protein: 3, carbs: 15, fats: 5, fiber: 0, unit: 'cup', baseQuantity: 1 },
  { name: 'Green Tea', category: 'Beverage', calories: 1, protein: 0.1, carbs: 0.2, fats: 0, fiber: 0, unit: 'cup', baseQuantity: 1 },
  { name: 'Black Tea', category: 'Beverage', calories: 2, protein: 0.1, carbs: 0.3, fats: 0, fiber: 0, unit: 'cup', baseQuantity: 1 },
  { name: 'Tea Biscuit', category: 'Snack', calories: 45, protein: 0.5, carbs: 8, fats: 1.5, fiber: 0.2, unit: 'piece', baseQuantity: 1 },
  { name: 'Chicken Breast', category: 'Meat', calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0, unit: 'g', baseQuantity: 100 },
  { name: 'Brown Rice', category: 'Grain', calories: 111, protein: 2.6, carbs: 23, fats: 0.9, fiber: 1.8, unit: 'g', baseQuantity: 100 },
  { name: 'Apple', category: 'Fruit', calories: 52, protein: 0.3, carbs: 14, fats: 0.2, fiber: 2.4, unit: 'piece', baseQuantity: 1 },
  { name: 'Boiled Egg', category: 'Protein', calories: 155, protein: 13, carbs: 1.1, fats: 11, fiber: 0, unit: 'piece', baseQuantity: 1 },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await FoodLibrary.deleteMany({});
    await FoodLibrary.insertMany(seedFoods);
    console.log('Food Library Seeded Successfully!');
  } catch (err) {
    console.error('Seeding Error:', err);
  } finally {
    process.exit();
  }
};

seedDB();
