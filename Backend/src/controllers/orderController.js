const { body } = require('express-validator');
const Order = require('../models/Order');
const Inventory = require('../models/Inventory');
const catchAsync = require('../utils/catchAsync');
const { emitOrderStatusUpdate } = require('../services/socket');

// ─── User Controllers ────────────────────────────────────────────────────

/**
 * POST /api/orders
 * Create a new order with status 'pending' payment.
 * The Razorpay order must have been created first via /api/payments/create-order.
 */
const createOrder = catchAsync(async (req, res) => {
  const { items, totalAmount, discount, couponCode, razorpayOrderId, deliveryAddress } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Order must have at least one item' });
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    totalAmount,
    discount: discount || 0,
    couponCode: couponCode || null,
    razorpayOrderId: razorpayOrderId || null,
    paymentStatus: 'pending',
    orderStatus: 'Order Received',
    deliveryAddress: deliveryAddress || '',
  });

  res.status(201).json({ success: true, data: order });
});

/**
 * POST /api/orders/:id/verify-payment
 * Verify Razorpay HMAC signature after successful test payment.
 * On success: marks order as paid, decrements inventory, emits socket event.
 */
const verifyPayment = catchAsync(async (req, res) => {
  const { razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;
  const crypto = require('crypto');
  const { RAZORPAY_KEY_SECRET } = require('../config/env');

  // HMAC verification: body = razorpayOrderId + '|' + razorpayPaymentId
  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  if (expectedSignature !== razorpaySignature) {
    return res.status(400).json({
      success: false,
      message: 'Payment verification failed: invalid signature',
    });
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  // Ensure this order belongs to the authenticated user
  if (order.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Not authorized' });
  }

  // Update payment fields
  order.paymentStatus = 'paid';
  order.razorpayPaymentId = razorpayPaymentId;
  order.razorpaySignature = razorpaySignature;
  order.orderStatus = 'Order Received';
  await order.save();

  // Decrement inventory stock based on order items
  await decrementInventory(order.items);

  // Emit real-time update to the user's socket room
  const io = req.app.locals.io;
  emitOrderStatusUpdate(io, order.user.toString(), {
    orderId: order._id,
    orderStatus: order.orderStatus,
  });

  res.json({
    success: true,
    message: 'Payment verified successfully',
    data: order,
  });
});

/**
 * GET /api/orders/my-orders
 * Fetch the authenticated user's orders, most recent first.
 */
const getMyOrders = catchAsync(async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20);

  res.json({ success: true, data: orders });
});

// ─── Admin Controllers ────────────────────────────────────────────────────

/**
 * GET /api/orders (admin)
 * Fetch all orders with user info, most recent first.
 */
const getAllOrders = catchAsync(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json({ success: true, data: orders });
});

/**
 * PATCH /api/orders/:id/status (admin)
 * Update order status and emit real-time update to the user.
 */
const VALID_STATUSES = ['Order Received', 'In Kitchen', 'Sent to Delivery'];

const updateOrderStatus = catchAsync(async (req, res) => {
  const { orderStatus } = req.body;

  if (!VALID_STATUSES.includes(orderStatus)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
    });
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus },
    { new: true }
  ).populate('user', 'name email');

  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  // Emit real-time update to the specific user's socket room
  const io = req.app.locals.io;
  emitOrderStatusUpdate(io, order.user._id.toString(), {
    orderId: order._id,
    orderStatus: order.orderStatus,
  });

  res.json({ success: true, data: order });
});

// ─── Helper: Decrement Inventory ─────────────────────────────────────────

/**
 * Decrement inventory for all ingredients used in an order.
 * Uses bulkWrite for efficiency. Clamps at 0 (no negative stock).
 */
const decrementInventory = async (orderItems) => {
  const bulkOps = [];

  for (const item of orderItems) {
    if (item.type === 'custom') {
      // Custom pizza: decrement each ingredient by 1 unit per pizza (qty * 1)
      const ingredients = [];

      if (item.base) ingredients.push({ category: 'base', name: item.base });
      if (item.sauce) ingredients.push({ category: 'sauce', name: item.sauce });
      if (item.cheese) ingredients.push({ category: 'cheese', name: item.cheese });
      if (item.vegetables && item.vegetables.length > 0) {
        item.vegetables.forEach((veg) => ingredients.push({ category: 'vegetable', name: veg }));
      }

      for (const ing of ingredients) {
        bulkOps.push({
          updateOne: {
            filter: { category: ing.category, name: ing.name },
            update: { $inc: { stockQuantity: -item.quantity } },
          },
        });
      }
    }
    // Menu pizzas don't track individual ingredients in inventory
    // (they use pre-made stock — can be extended later)
  }

  if (bulkOps.length > 0) {
    await Inventory.bulkWrite(bulkOps);
    // Ensure no negative stock (clamp to 0)
    await Inventory.updateMany({ stockQuantity: { $lt: 0 } }, { $set: { stockQuantity: 0 } });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
