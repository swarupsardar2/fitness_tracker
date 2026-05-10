const mongoose = require('mongoose');
const Gym = require('./models/Gym');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const mockGyms = [
  {
    name: "IronForge Fitness",
    address: "MG Road, Downtown Area",
    monthlyFee: 2499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
    features: ["AC", "Pool", "CrossFit", "Free WiFi", "Locker Room", "Shower"],
    location: { lat: 19.0760, lng: 72.8777 }
  },
  {
    name: "Elite Performance Hub",
    address: "Jubilee Hills, Hyderabad",
    monthlyFee: 1899,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop",
    features: ["AC", "CrossFit", "24/7 Access", "Sauna", "Nutritionist"],
    location: { lat: 17.4326, lng: 78.4071 }
  },
  {
    name: "FitZone Premium",
    address: "Indiranagar, Bangalore",
    monthlyFee: 1599,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&h=300&fit=crop",
    features: ["Pool", "AC", "Free Classes", "WiFi", "Juice Bar"],
    location: { lat: 12.9784, lng: 77.6408 }
  },
  {
    name: "Strength Arena 24/7",
    address: "Sector 7, Noida",
    monthlyFee: 1299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=300&fit=crop",
    features: ["24/7", "AC", "Parking", "Lockers", "Steam Room"],
    location: { lat: 28.5355, lng: 77.3910 }
  },
  {
    name: "CrossFit Warriors",
    address: "Bandra West, Mumbai",
    monthlyFee: 2999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1488459716781-6f3ee1e28e54?w=400&h=300&fit=crop",
    features: ["CrossFit", "Olympic Weights", "Coaching", "Community", "Nutrition Plan"],
    location: { lat: 19.0596, lng: 72.8295 }
  }
];

const seedGyms = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Gym.deleteMany({});
    await Gym.insertMany(mockGyms);
    console.log('Gyms seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding gyms:', error);
    process.exit(1);
  }
};

seedGyms();
