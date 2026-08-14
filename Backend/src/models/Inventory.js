const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ['base', 'sauce', 'cheese', 'vegetable'],
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    stockQuantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    unit: {
      type: String,
      default: 'units',
    },
    // Configurable per-item threshold for low-stock alerts
    lowStockThreshold: {
      type: Number,
      default: 10,
      min: 0,
    },
    // Track when the last low-stock alert was sent to avoid email spam
    lastAlertSentAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inventory', inventorySchema);
