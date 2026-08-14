const { body } = require('express-validator');
const Inventory = require('../models/Inventory');
const catchAsync = require('../utils/catchAsync');

// ─── Public ─────────────────────────────────────────────────────────────

/**
 * GET /api/inventory/options
 * Public endpoint for the pizza builder.
 * Returns only in-stock items grouped by category.
 */
const getBuilderOptions = catchAsync(async (req, res) => {
  const inStockItems = await Inventory.find({ stockQuantity: { $gt: 0 } });

  const grouped = {
    bases: inStockItems.filter((i) => i.category === 'base').map((i) => i.name),
    sauces: inStockItems.filter((i) => i.category === 'sauce').map((i) => i.name),
    cheeses: inStockItems.filter((i) => i.category === 'cheese').map((i) => i.name),
    vegetables: inStockItems.filter((i) => i.category === 'vegetable').map((i) => i.name),
  };

  res.json({ success: true, data: grouped });
});

// ─── Admin ───────────────────────────────────────────────────────────────

/**
 * GET /api/inventory (admin)
 * Full inventory with stock quantities, thresholds, etc.
 */
const getAllInventory = catchAsync(async (req, res) => {
  const inventory = await Inventory.find().sort({ category: 1, name: 1 });
  res.json({ success: true, data: inventory });
});

/**
 * PATCH /api/inventory/:id (admin)
 * Update stock quantity for an inventory item.
 */
const updateStock = catchAsync(async (req, res) => {
  const { stockQuantity } = req.body;
  if (stockQuantity === undefined || stockQuantity < 0) {
    return res.status(400).json({
      success: false,
      message: 'stockQuantity must be a non-negative number',
    });
  }

  const item = await Inventory.findByIdAndUpdate(
    req.params.id,
    { stockQuantity },
    { new: true, runValidators: true }
  );

  if (!item) {
    return res.status(404).json({ success: false, message: 'Inventory item not found' });
  }

  res.json({ success: true, data: item });
});

/**
 * PATCH /api/inventory/:id/threshold (admin)
 * Update the low-stock alert threshold for an inventory item.
 */
const updateThreshold = catchAsync(async (req, res) => {
  const { lowStockThreshold } = req.body;
  if (lowStockThreshold === undefined || lowStockThreshold < 0) {
    return res.status(400).json({
      success: false,
      message: 'lowStockThreshold must be a non-negative number',
    });
  }

  const item = await Inventory.findByIdAndUpdate(
    req.params.id,
    { lowStockThreshold },
    { new: true, runValidators: true }
  );

  if (!item) {
    return res.status(404).json({ success: false, message: 'Inventory item not found' });
  }

  res.json({ success: true, data: item });
});

module.exports = { getBuilderOptions, getAllInventory, updateStock, updateThreshold };
