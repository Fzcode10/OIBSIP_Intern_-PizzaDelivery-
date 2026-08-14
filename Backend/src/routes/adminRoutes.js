const express = require('express');
const router = express.Router();
const { adminLogin, getAdminMe, adminLoginValidation } = require('../controllers/adminAuthController');
const { getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { getAllInventory, updateStock, updateThreshold } = require('../controllers/inventoryController');
const validateRequest = require('../middleware/validateRequest');
const adminMiddleware = require('../middleware/adminMiddleware');

// Admin login — no auth required (public)
router.post('/login', adminLoginValidation, validateRequest, adminLogin);

// All routes below require valid admin JWT
router.get('/me', adminMiddleware, getAdminMe);

// Order management
router.get('/orders', adminMiddleware, getAllOrders);
router.patch('/orders/:id/status', adminMiddleware, updateOrderStatus);

// Inventory management
router.get('/inventory', adminMiddleware, getAllInventory);
router.patch('/inventory/:id', adminMiddleware, updateStock);
router.patch('/inventory/:id/threshold', adminMiddleware, updateThreshold);

module.exports = router;
