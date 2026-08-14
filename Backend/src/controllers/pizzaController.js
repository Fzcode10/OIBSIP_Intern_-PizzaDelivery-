const Pizza = require('../models/Pizza');
const catchAsync = require('../utils/catchAsync');

/**
 * GET /api/pizzas
 * List all available menu pizzas.
 */
const getMenuPizzas = catchAsync(async (req, res) => {
  const pizzas = await Pizza.find({ isAvailable: true }).sort({ createdAt: 1 });
  res.json({ success: true, data: pizzas });
});

module.exports = { getMenuPizzas };
