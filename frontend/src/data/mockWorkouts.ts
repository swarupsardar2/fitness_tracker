export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  instructions: string[];
  image?: string;
}

export interface WorkoutDay {
  day: number;
  dayName: string;
  focus: string;
  exercises: Exercise[];
  tips: string[];
}

export interface WorkoutPlan {
  id: string;
  age: number;
  experienceLevel: string;
  goal: string;
  trainingDays: number;
  duration: number;
  days: WorkoutDay[];
  summary: string;
}

export const mockExercises: { [key: string]: Exercise } = {
  benchPress: {
    id: "ex-1",
    name: "Barbell Bench Press",
    sets: 4,
    reps: "6-8",
    rest: "3 minutes",
    instructions: [
      "Lie flat on the bench with feet on the ground",
      "Grip the bar slightly wider than shoulder width",
      "Lower the bar to your chest with control",
      "Press the bar back up to starting position",
    ],
  },
  squats: {
    id: "ex-2",
    name: "Barbell Back Squats",
    sets: 4,
    reps: "6-8",
    rest: "3 minutes",
    instructions: [
      "Position bar across upper back",
      "Feet shoulder-width apart, chest up",
      "Lower hips back and down until thighs parallel",
      "Drive through heels to return to start",
    ],
  },
  deadlift: {
    id: "ex-3",
    name: "Deadlift",
    sets: 3,
    reps: "5-6",
    rest: "3-4 minutes",
    instructions: [
      "Bar over mid-foot, feet hip-width apart",
      "Hip hinge to grab the bar with straight arms",
      "Drive through heels, pulling the bar up legs",
      "Lock out at hip and knee simultaneously",
    ],
  },
  inclineDumbbell: {
    id: "ex-4",
    name: "Incline Dumbbell Press",
    sets: 3,
    reps: "8-10",
    rest: "2 minutes",
    instructions: [
      "Set bench to incline position",
      "Hold dumbbells at shoulder level",
      "Press dumbbells upward and slightly inward",
      "Lower with control to shoulder level",
    ],
  },
  "barbell Rows": {
    id: "ex-5",
    name: "Barbell Bent-Over Rows",
    sets: 4,
    reps: "6-8",
    rest: "2.5 minutes",
    instructions: [
      "Hip hinge with slight knee bend",
      "Bar hangs at arms length, shoulder-width grip",
      "Pull bar to lower chest/abdomen",
      "Lower with control, full stretch at bottom",
    ],
  },
  pullUps: {
    id: "ex-6",
    name: "Pull-ups",
    sets: 3,
    reps: "6-12",
    rest: "2 minutes",
    instructions: [
      "Hang from bar with grip slightly wider than shoulders",
      "Pull yourself up until chin above bar",
      "Lower with control to full extension",
      "Repeat for reps",
    ],
  },
  legPress: {
    id: "ex-7",
    name: "Leg Press",
    sets: 3,
    reps: "8-12",
    rest: "2 minutes",
    instructions: [
      "Sit with feet on platform, shoulder-width apart",
      "Lower weight by bending knees to 90 degrees",
      "Press through heels back to start",
      "Don't lock knees at top",
    ],
  },
  cableFlyes: {
    id: "ex-8",
    name: "Cable Flyes",
    sets: 3,
    reps: "10-12",
    rest: "1.5 minutes",
    instructions: [
      "Stand in middle of cable crossover",
      "Grab handles with slight bend in elbows",
      "Bring handles together in arc motion",
      "Return to start with control",
    ],
  },
};

export const generateMockWorkoutPlan = (
  age: number,
  experienceLevel: string,
  goal: string,
  trainingDays: number
): WorkoutPlan => {
  const daysMappings = {
    3: [
      {
        day: 1,
        dayName: "Monday",
        focus: "Chest & Triceps",
        exercises: [
          mockExercises.benchPress,
          mockExercises.inclineDumbbell,
          mockExercises.cableFlyes,
        ],
      },
      {
        day: 2,
        dayName: "Wednesday",
        focus: "Back & Biceps",
        exercises: [
          mockExercises.deadlift,
          mockExercises["barbell Rows"],
          mockExercises.pullUps,
        ],
      },
      {
        day: 3,
        dayName: "Friday",
        focus: "Legs",
        exercises: [mockExercises.squats, mockExercises.legPress],
      },
    ],
    4: [
      {
        day: 1,
        dayName: "Monday",
        focus: "Upper Power",
        exercises: [
          mockExercises.benchPress,
          mockExercises["barbell Rows"],
          mockExercises.pullUps,
        ],
      },
      {
        day: 2,
        dayName: "Tuesday",
        focus: "Lower Power",
        exercises: [mockExercises.squats, mockExercises.deadlift],
      },
      {
        day: 3,
        dayName: "Thursday",
        focus: "Upper Hypertrophy",
        exercises: [
          mockExercises.inclineDumbbell,
          mockExercises.cableFlyes,
        ],
      },
      {
        day: 4,
        dayName: "Saturday",
        focus: "Lower Hypertrophy",
        exercises: [mockExercises.legPress],
      },
    ],
    5: [
      {
        day: 1,
        dayName: "Monday",
        focus: "Chest",
        exercises: [mockExercises.benchPress, mockExercises.inclineDumbbell],
      },
      {
        day: 2,
        dayName: "Tuesday",
        focus: "Back",
        exercises: [mockExercises["barbell Rows"], mockExercises.pullUps],
      },
      {
        day: 3,
        dayName: "Wednesday",
        focus: "Legs",
        exercises: [mockExercises.squats, mockExercises.legPress],
      },
      {
        day: 4,
        dayName: "Thursday",
        focus: "Shoulders & Arms",
        exercises: [mockExercises.inclineDumbbell, mockExercises.cableFlyes],
      },
      {
        day: 5,
        dayName: "Saturday",
        focus: "Deadlift & Heavy",
        exercises: [mockExercises.deadlift],
      },
    ],
    6: [
      {
        day: 1,
        dayName: "Monday",
        focus: "Chest",
        exercises: [mockExercises.benchPress, mockExercises.cableFlyes],
      },
      {
        day: 2,
        dayName: "Tuesday",
        focus: "Back",
        exercises: [mockExercises["barbell Rows"], mockExercises.pullUps],
      },
      {
        day: 3,
        dayName: "Wednesday",
        focus: "Legs",
        exercises: [mockExercises.squats],
      },
      {
        day: 4,
        dayName: "Thursday",
        focus: "Shoulders",
        exercises: [mockExercises.inclineDumbbell],
      },
      {
        day: 5,
        dayName: "Friday",
        focus: "Arms",
        exercises: [mockExercises.cableFlyes],
      },
      {
        day: 6,
        dayName: "Saturday",
        focus: "Cardio & Core",
        exercises: [mockExercises.legPress],
      },
    ],
  };

  const workoutDays = daysMappings[
    trainingDays as keyof typeof daysMappings
  ] || daysMappings[3];

  return {
    id: `workout-${Date.now()}`,
    age,
    experienceLevel,
    goal,
    trainingDays,
    duration: 12,
    days: workoutDays.map((day) => ({
      ...day,
      tips: [
        `Warm up for 5-10 minutes before starting`,
        `Maintain proper form over heavy weight`,
        `Rest 48 hours before training same muscle groups`,
        `Track your lifts and aim for progressive overload`,
        `Stay hydrated throughout the session`,
      ],
    })) as WorkoutDay[],
    summary: `A customized ${trainingDays}-day per week workout plan designed for ${goal.toLowerCase()} with ${experienceLevel.toLowerCase()} experience level. This program focuses on compound movements for maximum strength and muscle gains.`,
  };
};
