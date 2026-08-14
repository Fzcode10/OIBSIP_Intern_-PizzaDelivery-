const { body } = require('express-validator');
const Admin = require('../models/Admin');
const catchAsync = require('../utils/catchAsync');
const { generateAdminToken } = require('../utils/generateToken');

const adminLoginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

/**
 * POST /api/admin/login
 * Authenticate admin using the separate Admin collection.
 * Returns a JWT signed with JWT_ADMIN_SECRET.
 * This endpoint is NOT connected to any user registration or user login flow.
 */
const adminLogin = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin || !(await admin.comparePassword(password))) {
    return res.status(401).json({
      success: false,
      message: 'Invalid admin credentials',
    });
  }

  const token = generateAdminToken(admin._id);

  res.json({
    success: true,
    token,
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
    },
  });
});

/**
 * GET /api/admin/me
 * Return current admin's profile (for verifying token on frontend).
 */
const getAdminMe = catchAsync(async (req, res) => {
  res.json({
    success: true,
    admin: req.admin,
  });
});

module.exports = { adminLogin, getAdminMe, adminLoginValidation };
