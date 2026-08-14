const express = require('express');
const router = express.Router();
const { createRazorpayOrder } = require('../controllers/paymentController');
const authMiddleware = require('../middleware/authMiddleware');

// User must be logged in to create a payment
router.post('/create-order', authMiddleware, createRazorpayOrder);

module.exports = router;
