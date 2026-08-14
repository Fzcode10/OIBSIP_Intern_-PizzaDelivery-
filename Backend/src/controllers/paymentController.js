const Razorpay = require('razorpay');
const catchAsync = require('../utils/catchAsync');
const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = require('../config/env');

/**
 * Lazily create Razorpay instance (only if keys are configured).
 * In test mode with no keys, this will fail gracefully.
 */
const getRazorpayInstance = () => {
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    throw Object.assign(new Error('Razorpay API keys not configured in environment variables'), {
      statusCode: 503,
    });
  }
  return new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET,
  });
};

/**
 * POST /api/payments/create-order
 * Creates a Razorpay order in test mode.
 * Returns the razorpay order_id and the public key_id for the frontend Checkout modal.
 *
 * Payment flow:
 * 1. Frontend calls this → gets razorpay_order_id
 * 2. Frontend opens Razorpay Checkout modal with order_id
 * 3. User clicks "Success" in test mode → Razorpay returns payment_id + signature
 * 4. Frontend calls POST /api/orders/:id/verify-payment to confirm
 */
const createRazorpayOrder = catchAsync(async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Amount must be a positive number (in paise for INR)',
    });
  }

  const razorpay = getRazorpayInstance();

  // Razorpay expects amount in paise (1 INR = 100 paise)
  const order = await razorpay.orders.create({
    amount: Math.round(amount), // should already be in paise from frontend
    currency,
    receipt: receipt || `receipt_${Date.now()}`,
  });

  res.json({
    success: true,
    data: {
      razorpayOrderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: RAZORPAY_KEY_ID, // public key returned to frontend for Checkout modal
    },
  });
});

module.exports = { createRazorpayOrder };
