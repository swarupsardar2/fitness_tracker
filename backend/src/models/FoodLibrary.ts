import mongoose, { Schema, Document } from 'mongoose';

export interface IFoodLibrary extends Document {
  name: string;
  category: string;
  baseQuantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  imageUrl: string;
}

const FoodLibrarySchema: Schema = new Schema({
  name: { type: String, required: true, index: true },
  category: { type: String, required: true },
  baseQuantity: { type: Number, default: 100 }, // 100g or 1 piece
  unit: { type: String, default: 'g' },
  calories: { type: Number, required: true },
  protein: { type: Number, required: true },
  carbs: { type: Number, required: true },
  fats: { type: Number, required: true },
  fiber: { type: Number, default: 0 },
  imageUrl: { type: String, default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c' }
});

export default mongoose.model<IFoodLibrary>('FoodLibrary', FoodLibrarySchema);
