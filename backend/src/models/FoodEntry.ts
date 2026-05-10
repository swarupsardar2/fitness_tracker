import mongoose, { Schema, Document } from 'mongoose';
import { IFoodEntry } from '../types/food';

export interface IFoodEntryDocument extends IFoodEntry, Document {}

const FoodEntrySchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  mealType: { 
    type: String, 
    required: true,
    enum: ["breakfast", "lunch", "dinner", "morning_snacks", "evening_snacks"]
  },
  foodName: { type: String, required: true },
  quantity: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number },
  carbs: { type: Number },
  fat: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IFoodEntryDocument>('FoodEntry', FoodEntrySchema);
