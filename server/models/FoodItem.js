const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    maxlength: 100
  },
  ingredients: {
    type: String
  },
  origin: {
    type: String
  },
  interestingFacts: {
    type: String
  },
  allergies: [{
    type: String
  }],
  images: [{
    url: String,
    source: String
  }],
  scannedFrom: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('FoodItem', foodItemSchema);
