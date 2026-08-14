const express = require('express');
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  getMyOrders,
} = require('../controllers/orderController');
const authMiddleware = require('../middleware/authMiddleware');

// All order routes require user authentication
router.post('/', authMiddleware, createOrder);
router.get('/my-orders', authMiddleware, getMyOrders);
router.post('/:id/verify-payment', authMiddleware, verifyPayment);

module.exports = router;
