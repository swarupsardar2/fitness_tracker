export interface Meal {
  id: string;
  name: string;
  items: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  time: string;
  image?: string;
}

export interface DayDiet {
  day: number;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface DietPlan {
  id: string;
  duration: number;
  goal: string;
  dietType: string;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  days: DayDiet[];
}

export const mockFoods = {
  indianVeg: {
    breakfast: [
      {
        name: "Masala Dosa",
        calories: 350,
        protein: 12,
        carbs: 55,
        fat: 8,
      },
      {
        name: "Idli with Sambar",
        calories: 300,
        protein: 10,
        carbs: 45,
        fat: 5,
      },
      {
        name: "Upma",
        calories: 280,
        protein: 8,
        carbs: 48,
        fat: 6,
      },
    ],
    lunch: [
      {
        name: "Roti + Paneer Butter Masala + Dal",
        calories: 550,
        protein: 28,
        carbs: 60,
        fat: 18,
      },
      {
        name: "Rice + Chole Masala + Cucumber Raita",
        calories: 520,
        protein: 18,
        carbs: 75,
        fat: 12,
      },
      {
        name: "Naan + Baingan Bharta + Mixed Vegetables",
        calories: 480,
        protein: 15,
        carbs: 65,
        fat: 15,
      },
    ],
    dinner: [
      {
        name: "Chapati + Moong Dal + Spinach",
        calories: 380,
        protein: 16,
        carbs: 50,
        fat: 10,
      },
      {
        name: "Brown Rice + Rajma + Tomato Salad",
        calories: 420,
        protein: 15,
        carbs: 65,
        fat: 8,
      },
      {
        name: "Roti + Mixed Vegetable Curry + Dal Makhani",
        calories: 450,
        protein: 18,
        carbs: 55,
        fat: 16,
      },
    ],
  },
  indianNonVeg: {
    breakfast: [
      {
        name: "Omelette + Whole Wheat Toast + Orange Juice",
        calories: 380,
        protein: 18,
        carbs: 40,
        fat: 12,
      },
      {
        name: "Chicken Upma",
        calories: 420,
        protein: 22,
        carbs: 45,
        fat: 10,
      },
      {
        name: "Egg Paratha + Yogurt",
        calories: 400,
        protein: 20,
        carbs: 48,
        fat: 12,
      },
    ],
    lunch: [
      {
        name: "Roti + Chicken Tikka Masala + Rice",
        calories: 650,
        protein: 38,
        carbs: 75,
        fat: 18,
      },
      {
        name: "Rice + Fish Curry + Dal + Salad",
        calories: 620,
        protein: 35,
        carbs: 70,
        fat: 16,
      },
      {
        name: "Naan + Tandoori Chicken + Mixed Vegetables",
        calories: 580,
        protein: 32,
        carbs: 60,
        fat: 16,
      },
    ],
    dinner: [
      {
        name: "Roti + Mutton Keema + Green Salad",
        calories: 480,
        protein: 28,
        carbs: 48,
        fat: 14,
      },
      {
        name: "Brown Rice + Grilled Fish + Steamed Broccoli",
        calories: 450,
        protein: 30,
        carbs: 55,
        fat: 10,
      },
      {
        name: "Chapati + Chicken Curry + Dal + Cucumber Raita",
        calories: 520,
        protein: 32,
        carbs: 58,
        fat: 14,
      },
    ],
  },
};

export const mockMeals = {
  earlyMorning: [
    { name: "Banana + Almond Milk", calories: 150, protein: 4, carbs: 25, fat: 4 },
    { name: "Apple + Water", calories: 95, protein: 0, carbs: 25, fat: 0 },
  ],
  preWorkout: [
    { name: "Rice Cakes + Honey", calories: 200, protein: 2, carbs: 45, fat: 1 },
    { name: "Oats + Banana", calories: 200, protein: 6, carbs: 40, fat: 3 },
  ],
  postWorkout: [
    { name: "Protein Shake + Banana", calories: 280, protein: 25, carbs: 35, fat: 3 },
    { name: "Chicken Sandwich + Orange Juice", calories: 350, protein: 20, carbs: 45, fat: 8 },
  ],
  beforeBed: [
    { name: "Casein Shake + Almonds", calories: 250, protein: 20, carbs: 15, fat: 10 },
    { name: "Greek Yogurt + Berries", calories: 200, protein: 18, carbs: 25, fat: 4 },
  ],
};

export const generateMockDietPlan = (goal: string, dietType: string): DietPlan => {
  const isVeg = dietType === "Veg" || dietType === "Vegan";
  const foods = isVeg ? mockFoods.indianVeg : mockFoods.indianNonVeg;

  return {
    id: `diet-${Date.now()}`,
    duration: 30,
    goal,
    dietType,
    totalCalories: 2200,
    totalProtein: 150,
    totalCarbs: 250,
    totalFat: 60,
    days: Array.from({ length: 7 }, (_, dayIdx) => ({
      day: dayIdx + 1,
      meals: [
        {
          id: `meal-${dayIdx}-1`,
          name: "Early Morning",
          items: mockMeals.earlyMorning.map((m) => m.name),
          calories: 150,
          protein: 4,
          carbs: 25,
          fat: 4,
          time: "06:00 AM",
        },
        {
          id: `meal-${dayIdx}-2`,
          name: "Breakfast",
          items: [foods.breakfast[dayIdx % 3].name],
          calories: foods.breakfast[dayIdx % 3].calories,
          protein: foods.breakfast[dayIdx % 3].protein,
          carbs: foods.breakfast[dayIdx % 3].carbs,
          fat: foods.breakfast[dayIdx % 3].fat,
          time: "08:00 AM",
        },
        {
          id: `meal-${dayIdx}-3`,
          name: "Pre-Workout",
          items: mockMeals.preWorkout.map((m) => m.name),
          calories: 200,
          protein: 4,
          carbs: 42,
          fat: 2,
          time: "12:00 PM",
        },
        {
          id: `meal-${dayIdx}-4`,
          name: "Lunch",
          items: [foods.lunch[dayIdx % 3].name],
          calories: foods.lunch[dayIdx % 3].calories,
          protein: foods.lunch[dayIdx % 3].protein,
          carbs: foods.lunch[dayIdx % 3].carbs,
          fat: foods.lunch[dayIdx % 3].fat,
          time: "01:30 PM",
        },
        {
          id: `meal-${dayIdx}-5`,
          name: "Post-Workout",
          items: mockMeals.postWorkout.map((m) => m.name),
          calories: 300,
          protein: 22,
          carbs: 40,
          fat: 5,
          time: "04:00 PM",
        },
        {
          id: `meal-${dayIdx}-6`,
          name: "Dinner",
          items: [foods.dinner[dayIdx % 3].name],
          calories: foods.dinner[dayIdx % 3].calories,
          protein: foods.dinner[dayIdx % 3].protein,
          carbs: foods.dinner[dayIdx % 3].carbs,
          fat: foods.dinner[dayIdx % 3].fat,
          time: "07:30 PM",
        },
        {
          id: `meal-${dayIdx}-7`,
          name: "Before Bed",
          items: mockMeals.beforeBed.map((m) => m.name),
          calories: 200,
          protein: 18,
          carbs: 20,
          fat: 7,
          time: "09:30 PM",
        },
      ],
      totalCalories: 2200,
      totalProtein: 150,
      totalCarbs: 252,
      totalFat: 60,
    })),
  };
};
