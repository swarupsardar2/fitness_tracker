export type MealType = "breakfast" | "lunch" | "dinner" | "morning_snacks" | "evening_snacks";

export interface FoodEntry {
  _id: string;
  userId: string;
  mealType: MealType;
  foodName: string;
  quantity: string;
  calories: number;
  createdAt: string;
}

export interface ParsedFood {
  name: string;
  quantity: string;
  calories: number;
}

export interface AIResponse {
  items: ParsedFood[];
  totalCalories: number;
}
