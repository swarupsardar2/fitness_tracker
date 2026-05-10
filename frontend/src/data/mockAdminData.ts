export interface AdminUser {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Elite";
  credits: number;
  status: "Active" | "Inactive";
  joinedDate: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
}

export const mockAdminUsers: AdminUser[] = [
  {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    plan: "Pro",
    credits: 150,
    status: "Active",
    joinedDate: "2024-01-15",
  },
  {
    id: "user-2",
    name: "Sarah Smith",
    email: "sarah@example.com",
    plan: "Elite",
    credits: 500,
    status: "Active",
    joinedDate: "2024-02-10",
  },
  {
    id: "user-3",
    name: "Mike Johnson",
    email: "mike@example.com",
    plan: "Free",
    credits: 0,
    status: "Active",
    joinedDate: "2024-03-05",
  },
  {
    id: "user-4",
    name: "Emily Brown",
    email: "emily@example.com",
    plan: "Pro",
    credits: 75,
    status: "Inactive",
    joinedDate: "2023-11-20",
  },
];

export const mockPlans: MembershipPlan[] = [
  {
    id: "plan-1",
    name: "Free",
    price: 0,
    duration: "Lifetime",
    features: ["Basic Workout Plans", "Community Access"],
  },
  {
    id: "plan-2",
    name: "Pro",
    price: 999,
    duration: "Monthly",
    features: ["Advanced AI Planner", "Trainer Support", "Ad-Free Experience"],
  },
  {
    id: "plan-3",
    name: "Elite",
    price: 2499,
    duration: "Monthly",
    features: ["1-on-1 Coaching", "Diet Plans", "Supplement Discounts", "All Features"],
  },
];
