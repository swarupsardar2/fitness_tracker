import mongoose, { Schema, Document } from 'mongoose';

export type MealType = "breakfast" | "lunch" | "dinner" | "morning_snack" | "evening_snack";

export interface IFoodLog extends Document {
  userId: mongoose.Types.ObjectId;
  mealType: MealType;
  foodId: mongoose.Types.ObjectId;
  name: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  loggedAt: Date;
}

const FoodLogSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  mealType: { 
    type: String, 
    required: true,
    enum: ["breakfast", "lunch", "dinner", "morning_snack", "evening_snack"]
  },
  foodId: { type: Schema.Types.ObjectId, ref: 'FoodLibrary' },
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

export default mongoose.model<IFoodLog>('FoodLog', FoodLogSchema);
