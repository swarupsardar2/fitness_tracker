export interface IFoodEntry {
  userId: string;
  mealType: "breakfast" | "lunch" | "dinner" | "morning_snacks" | "evening_snacks";
  foodName: string;
  quantity: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  createdAt: Date;
}

export interface AddFoodBody {
  userId: string;
  mealType: "breakfast" | "lunch" | "dinner" | "morning_snacks" | "evening_snacks";
  foodName: string;
  quantity: string;
  calories: number;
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
