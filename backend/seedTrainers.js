const mongoose = require('mongoose');
const Trainer = require('./models/Trainer');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const mockTrainers = [
  {
    name: "Arjun Kumar",
    specialization: "Strength & Conditioning",
    experience: 8,
    rating: 4.9,
    reviews: 243,
    certifications: ["NSCA-CPT", "ISSA-CFT", "NASM-CES"],
    sessionFee: 1500,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop",
    bio: "Specialized in strength training and powerlifting programs. Transformed 500+ clients."
  },
  {
    name: "Priya Sharma",
    specialization: "Weight Loss & HIIT",
    experience: 6,
    rating: 4.8,
    reviews: 198,
    certifications: ["ACE-CPT", "ISSF-CFT"],
    sessionFee: 1200,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    bio: "Expert in HIIT and cardio conditioning. Specializing in rapid fat loss programs."
  },
  {
    name: "Vikram Singh",
    specialization: "Bodybuilding & Muscle Gain",
    experience: 10,
    rating: 4.9,
    reviews: 312,
    certifications: ["IFBB-Pro", "NASM-CES", "ISSF-CFT"],
    sessionFee: 2000,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bio: "Former national bodybuilding champion. Specialized in muscle hypertrophy and nutrition."
  },
  {
    name: "Neha Kapoor",
    specialization: "Yoga & Flexibility",
    experience: 7,
    rating: 4.7,
    reviews: 167,
    certifications: ["RYT-500", "NASM-CES"],
    sessionFee: 800,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    bio: "Certified yoga instructor and mobility expert. Transform flexibility and recovery."
  }
];

const seedTrainers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Trainer.deleteMany({});
    await Trainer.insertMany(mockTrainers);
    console.log('Trainers seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding trainers:', error);
    process.exit(1);
  }
};

seedTrainers();
