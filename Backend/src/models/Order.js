const mongoose = require('mongoose');

// Each item in an order can be a pre-defined menu pizza OR a custom-built pizza
const orderItemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['menu', 'custom'],
      required: true,
    },
    // For menu type: reference to Pizza document
    pizzaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pizza',
    },
    pizzaName: String, // snapshot at time of order

    // For custom type: individual ingredient selections
    base: String,
    sauce: String,
    cheese: String,
    vegetables: [String],

    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Order must have at least one item',
      },
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    // Coupon / discount applied
    discount: {
      type: Number,
      default: 0,
    },
    couponCode: String,

    // Razorpay payment tracking
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending',
    },
    razorpayOrderId: String,   // created by backend before checkout
    razorpayPaymentId: String, // returned by Razorpay after successful payment
    razorpaySignature: String, // HMAC signature for verification

    // Order lifecycle status shown to user and admin
    orderStatus: {
      type: String,
      enum: ['Order Received', 'In Kitchen', 'Sent to Delivery'],
      default: 'Order Received',
    },

    // Delivery details
    deliveryAddress: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
