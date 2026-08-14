const mongoose = require('mongoose');

// Pre-defined menu pizzas (seeded from seed.js, not user-created)
const pizzaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    category: {
      type: String,
      enum: ['Pizzas', 'Deals', 'Melts', 'Sides', 'Drinks'],
      default: 'Pizzas',
    },
    badge: String,
    isVeg: {
      type: Boolean,
      default: true,
    },
    spiceLevel: {
      type: Number,
      default: 0,
      min: 0,
      max: 3,
    },
    rating: {
      type: Number,
      default: 4.5,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pizza', pizzaSchema);
