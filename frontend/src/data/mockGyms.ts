export interface Equipment {
  name: string;
  quantity: number;
}

export interface Trainer {
  name: string;
  specialization: string;
  sessionFee: string;
}

export interface Gym {
  id: string;
  name: string;
  distance: number;
  rating: number;
  reviews: number;
  openingHours: string;
  closingHours: string;
  monthlyFee: number;
  contactNumber: string;
  amenities: string[];
  equipment: Equipment[];
  trainers: Trainer[];
  image: string;
  address: string;
}

export const mockGyms: Gym[] = [
  {
    id: "gym-1",
    name: "IronForge Fitness",
    distance: 2.3,
    rating: 4.8,
    reviews: 156,
    openingHours: "06:00",
    closingHours: "23:00",
    monthlyFee: 2499,
    contactNumber: "+91-9876543210",
    amenities: ["AC", "Pool", "CrossFit", "Free WiFi", "Locker Room", "Shower"],
    equipment: [
      { name: "Dumbbells", quantity: 50 },
      { name: "Barbells", quantity: 20 },
      { name: "Cardio Machines", quantity: 15 },
      { name: "Benches", quantity: 12 },
      { name: "Smith Machine", quantity: 8 },
    ],
    trainers: [
      { name: "Rajesh Kumar", specialization: "Strength Training", sessionFee: "₹1500" },
      { name: "Priya Singh", specialization: "CrossFit Coach", sessionFee: "₹2000" },
      { name: "Arjun Patel", specialization: "Physique Specialist", sessionFee: "₹1200" },
    ],
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
    address: "MG Road, Downtown Area",
  },
  {
    id: "gym-2",
    name: "Elite Performance Hub",
    distance: 3.1,
    rating: 4.6,
    reviews: 98,
    openingHours: "05:30",
    closingHours: "22:00",
    monthlyFee: 1899,
    contactNumber: "+91-8765432109",
    amenities: ["AC", "CrossFit", "24/7 Access", "Sauna", "Nutritionist"],
    equipment: [
      { name: "Dumbbells", quantity: 40 },
      { name: "CrossFit Rigs", quantity: 6 },
      { name: "Kettlebells", quantity: 25 },
      { name: "Treadmills", quantity: 12 },
      { name: "Medicine Balls", quantity: 30 },
    ],
    trainers: [
      { name: "Aditya Verma", specialization: "CrossFit", sessionFee: "₹1800" },
      { name: "Neha Sharma", specialization: "Functional Fitness", sessionFee: "₹1400" },
    ],
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop",
    address: "Jubilee Hills, Hyderabad",
  },
  {
    id: "gym-3",
    name: "FitZone Premium",
    distance: 1.8,
    rating: 4.7,
    reviews: 203,
    openingHours: "06:30",
    closingHours: "22:30",
    monthlyFee: 1599,
    contactNumber: "+91-7654321098",
    amenities: ["Pool", "AC", "Free Classes", "WiFi", "Juice Bar"],
    equipment: [
      { name: "Dumbbells", quantity: 60 },
      { name: "Yoga Mats", quantity: 50 },
      { name: "Stationary Bikes", quantity: 18 },
      { name: "Cable Machines", quantity: 10 },
      { name: "Resistance Bands", quantity: 100 },
    ],
    trainers: [
      { name: "Meera Iyer", specialization: "Yoga & Pilates", sessionFee: "₹800" },
      { name: "Vikram Singh", specialization: "Weight Loss", sessionFee: "₹1000" },
      { name: "Deepika Nair", specialization: "Athletic Training", sessionFee: "₹1300" },
    ],
    image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&h=300&fit=crop",
    address: "Indiranagar, Bangalore",
  },
  {
    id: "gym-4",
    name: "Strength Arena 24/7",
    distance: 4.2,
    rating: 4.5,
    reviews: 142,
    openingHours: "00:00",
    closingHours: "23:59",
    monthlyFee: 1299,
    contactNumber: "+91-6543210987",
    amenities: ["24/7", "AC", "Parking", "Lockers", "Steam Room"],
    equipment: [
      { name: "Barbells", quantity: 30 },
      { name: "Dumbbells", quantity: 80 },
      { name: "Power Racks", quantity: 5 },
      { name: "Leg Press Machine", quantity: 4 },
      { name: "Cable Crossover", quantity: 3 },
    ],
    trainers: [
      { name: "Rohan Gupta", specialization: "Powerlifting", sessionFee: "₹1600" },
      { name: "Sameer Khan", specialization: "Strength Building", sessionFee: "₹1200" },
    ],
    image: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop",
    address: "Sector 7, Noida",
  },
  {
    id: "gym-5",
    name: "CrossFit Warriors",
    distance: 5.0,
    rating: 4.9,
    reviews: 87,
    openingHours: "06:00",
    closingHours: "21:00",
    monthlyFee: 2999,
    contactNumber: "+91-5432109876",
    amenities: ["CrossFit", "Olympic Weights", "Coaching", "Community", "Nutrition Plan"],
    equipment: [
      { name: "Olympic Plates", quantity: 200 },
      { name: "CrossFit Boxes", quantity: 20 },
      { name: "Battle Ropes", quantity: 8 },
      { name: "Wall Balls", quantity: 25 },
      { name: "Rowing Machines", quantity: 10 },
    ],
    trainers: [
      { name: "Sarah Mitchell", specialization: "CrossFit Level 2", sessionFee: "₹2000" },
      { name: "Marcus Johnson", specialization: "Olympic Lifting", sessionFee: "₹2200" },
    ],
    image: "https://images.unsplash.com/photo-1488459716781-6f3ee1e28e54?w=400&h=300&fit=crop",
    address: "Bandra West, Mumbai",
  },
  {
    id: "gym-6",
    name: "TheFitness Club",
    distance: 2.7,
    rating: 4.4,
    reviews: 165,
    openingHours: "06:00",
    closingHours: "22:00",
    monthlyFee: 1799,
    contactNumber: "+91-4321098765",
    amenities: ["AC", "Pool", "Yoga", "Cardio Area", "Weights"],
    equipment: [
      { name: "Dumbbells", quantity: 45 },
      { name: "Yoga Mats", quantity: 40 },
      { name: "Elliptical Machines", quantity: 14 },
      { name: "Punching Bags", quantity: 6 },
      { name: "Mirror Walls", quantity: 1 },
    ],
    trainers: [
      { name: "Anjali Desai", specialization: "Yoga & Wellness", sessionFee: "₹900" },
      { name: "Bhushan Rao", specialization: "General Fitness", sessionFee: "₹1100" },
    ],
    image: "https://images.unsplash.com/photo-1541534026065-822c7b8b3a15?w=400&h=300&fit=crop",
    address: "Koramangala, Bangalore",
  },
  {
    id: "gym-7",
    name: "Urban Fitness Studio",
    distance: 1.2,
    rating: 4.3,
    reviews: 76,
    openingHours: "07:00",
    closingHours: "21:30",
    monthlyFee: 999,
    contactNumber: "+91-3210987654",
    amenities: ["AC", "Cardio", "Free WiFi", "Beginner Classes"],
    equipment: [
      { name: "Treadmills", quantity: 10 },
      { name: "Dumbbells", quantity: 30 },
      { name: "Exercise Bikes", quantity: 8 },
      { name: "Adjustable Benches", quantity: 5 },
    ],
    trainers: [
      { name: "Ravi Kumar", specialization: "Beginner Training", sessionFee: "₹700" },
    ],
    image: "https://images.unsplash.com/photo-1549576528-b0f0e4e3975a?w=400&h=300&fit=crop",
    address: "Andheri, Mumbai",
  },
  {
    id: "gym-8",
    name: "ProAthletes Zone",
    distance: 6.1,
    rating: 4.7,
    reviews: 124,
    openingHours: "05:00",
    closingHours: "23:00",
    monthlyFee: 2199,
    contactNumber: "+91-2109876543",
    amenities: ["Olympic Lifting", "Powerlifting", "Coaching", "Recovery Area", "Meal Plan"],
    equipment: [
      { name: "Olympic Bars", quantity: 15 },
      { name: "Bumper Plates", quantity: 300 },
      { name: "Monolift", quantity: 1 },
      { name: "Competition Platform", quantity: 2 },
      { name: "Recovery Pods", quantity: 4 },
    ],
    trainers: [
      { name: "Coach Alexander", specialization: "Olympic Lifting", sessionFee: "₹2500" },
      { name: "Natasha Volkov", specialization: "Powerlifting", sessionFee: "₹2300" },
    ],
    image: "https://images.unsplash.com/photo-1532619675605-1ede6c2e5611?w=400&h=300&fit=crop",
    address: "Rajajinagar, Bangalore",
  },
  {
    id: "gym-9",
    name: "FitnessOne Deluxe",
    distance: 3.5,
    rating: 4.6,
    reviews: 189,
    openingHours: "06:00",
    closingHours: "23:30",
    monthlyFee: 2899,
    contactNumber: "+91-1098765432",
    amenities: ["Luxury", "Pool", "Sauna", "Steam", "Spa", "Personal Training"],
    equipment: [
      { name: "Dumbbells", quantity: 100 },
      { name: "Cardio Equipment", quantity: 25 },
      { name: "Cable Machines", quantity: 12 },
      { name: "Free Weights", quantity: 500 },
      { name: "Recovery Zones", quantity: 3 },
    ],
    trainers: [
      { name: "Emma Sterling", specialization: "Luxury Personal Training", sessionFee: "₹3000" },
      { name: "James Wilson", specialization: "Transformation Expert", sessionFee: "₹2800" },
      { name: "Sofia Garcia", specialization: "Nutrition & Fitness", sessionFee: "₹2500" },
    ],
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6c5d?w=400&h=300&fit=crop",
    address: "Fort, Pune",
  },
  {
    id: "gym-10",
    name: "GymX Downtown",
    distance: 0.8,
    rating: 4.5,
    reviews: 213,
    openingHours: "06:30",
    closingHours: "22:00",
    monthlyFee: 1499,
    contactNumber: "+91-9123456789",
    amenities: ["AC", "All Equipment", "Classes", "Parking", "Locker Room"],
    equipment: [
      { name: "Dumbbells", quantity: 70 },
      { name: "Barbells", quantity: 25 },
      { name: "Cardio Machines", quantity: 20 },
      { name: "Smith Machines", quantity: 4 },
      { name: "Cable Machines", quantity: 8 },
    ],
    trainers: [
      { name: "Alok Singh", specialization: "General Fitness", sessionFee: "₹1000" },
      { name: "Pooja Patel", specialization: "Weight Loss", sessionFee: "₹1100" },
      { name: "Nitin Desai", specialization: "Muscle Gain", sessionFee: "₹1200" },
    ],
    image: "https://images.unsplash.com/photo-1554080221-cbf485dd5f69?w=400&h=300&fit=crop",
    address: "Downtown, Delhi",
  },
];
