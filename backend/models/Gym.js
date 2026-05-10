const mongoose = require('mongoose');

const gymSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  monthlyFee: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  image: { type: String },
  images: [{ type: String }],
  description: { type: String },
  location: {
    lat: Number,
    lng: Number
  },
  features: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Gym', gymSchema);
