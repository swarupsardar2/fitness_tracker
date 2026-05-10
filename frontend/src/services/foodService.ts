import { apiRequest } from "@/lib/api";

export type MealType = "breakfast" | "lunch" | "dinner" | "morning_snack" | "evening_snack";

export interface FoodLibraryItem {
  _id: string;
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

export interface FoodLogEntry {
  _id: string;
  userId: string;
  mealType: MealType;
  foodId?: string;
  name: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  loggedAt: string;
}

export const foodService = {
  search: async (query: string): Promise<FoodLibraryItem[]> => {
    return apiRequest(`/food/search?q=${query}`, 'GET');
  },

  getFoodDetails: async (id: string): Promise<FoodLibraryItem> => {
    return apiRequest(`/food/details/${id}`, 'GET');
  },

  logFood: async (log: Omit<FoodLogEntry, "_id" | "loggedAt">): Promise<FoodLogEntry> => {
    return apiRequest('/food/log', 'POST', log);
  },

  getDailyLogs: async (userId: string): Promise<FoodLogEntry[]> => {
    return apiRequest(`/food/logs/${userId}`, 'GET');
  },

  updateLog: async (id: string, update: Partial<FoodLogEntry>): Promise<FoodLogEntry> => {
    return apiRequest(`/food/log/${id}`, 'PUT', update);
  },

  deleteLog: async (id: string): Promise<void> => {
    return apiRequest(`/food/log/${id}`, 'DELETE');
  }
};
