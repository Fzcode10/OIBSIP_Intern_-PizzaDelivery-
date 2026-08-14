const { body } = require('express-validator');
const crypto = require('crypto');
const User = require('../models/User');
const EmailVerificationToken = require('../models/EmailVerificationToken');
const PasswordReset = require('../models/PasswordReset');
const catchAsync = require('../utils/catchAsync');
const { generateUserToken, generateSecureToken, hashToken } = require('../utils/generateToken');
const { sendVerificationEmail, sendPasswordResetEmail } = require('../services/emailService');

// ─── Validation rules (used in routes) ────────────────────────────────────
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 80 }),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const forgotPasswordValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
];

const resetPasswordValidation = [
  body('password')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters'),
];

// ─── Controllers ──────────────────────────────────────────────────────────

/**
 * POST /api/auth/register
 * Register a new user and send verification email.
 */
const register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;

  // Check for existing account
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email already exists',
    });
  }

  // Create user (password hashed by model pre-save hook)
  const user = await User.create({ name, email, passwordHash: password });

  // Generate and store verification token (store hash, email raw)
  const { rawToken, tokenHash } = generateSecureToken();
  await EmailVerificationToken.create({
    userId: user._id,
    tokenHash,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
  });

  // Send verification email (fire and forget — don't fail registration if email fails)
  try {
    await sendVerificationEmail(email, name, rawToken);
  } catch (emailErr) {
    console.error('[Auth] Verification email failed:', emailErr.message);
  }

  res.status(201).json({
    success: true,
    message: 'Account created! Please check your email to verify your account.',
  });
});

/**
 * GET /api/auth/verify-email/:token
 * Verify the user's email via the token from the email link.
 */
const verifyEmail = catchAsync(async (req, res) => {
  const { token } = req.params;
  const tokenHash = hashToken(token);

  const record = await EmailVerificationToken.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  });

  if (!record) {
    return res.status(400).json({
      success: false,
      message: 'Verification link is invalid or has expired.',
    });
  }

  // Mark user as verified
  await User.findByIdAndUpdate(record.userId, { isVerified: true });

  // Delete the used token
  await EmailVerificationToken.deleteOne({ _id: record._id });

  res.json({
    success: true,
    message: 'Email verified successfully! You can now log in.',
  });
});

/**
 * POST /api/auth/login
 * Authenticate user and return JWT.
 */
const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  if (!user.isVerified) {
    return res.status(403).json({
      success: false,
      message: 'Please verify your email address before logging in.',
    });
  }

  const token = generateUserToken(user._id);

  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

/**
 * POST /api/auth/forgot-password
 * Send password reset email.
 */
const forgotPassword = catchAsync(async (req, res) => {
  const { email } = req.body;

  // Always respond with the same message to prevent email enumeration
  const user = await User.findOne({ email });
  if (user) {
    // Delete any existing reset tokens for this user
    await PasswordReset.deleteMany({ userId: user._id });

    const { rawToken, tokenHash } = generateSecureToken();
    await PasswordReset.create({
      userId: user._id,
      tokenHash,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
    });

    try {
      await sendPasswordResetEmail(email, user.name, rawToken);
    } catch (emailErr) {
      console.error('[Auth] Password reset email failed:', emailErr.message);
    }
  }

  res.json({
    success: true,
    message: 'If an account with that email exists, a password reset link has been sent.',
  });
});

/**
 * POST /api/auth/reset-password/:token
 * Reset user's password using the token from the reset email.
 */
const resetPassword = catchAsync(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const tokenHash = hashToken(token);
  const record = await PasswordReset.findOne({
    tokenHash,
    expiresAt: { $gt: new Date() },
  });

  if (!record) {
    return res.status(400).json({
      success: false,
      message: 'Password reset link is invalid or has expired.',
    });
  }

  const user = await User.findById(record.userId);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }

  // Update password (model hook will re-hash it)
  user.passwordHash = password;
  await user.save();

  // Delete the used reset token
  await PasswordReset.deleteOne({ _id: record._id });

  res.json({
    success: true,
    message: 'Password reset successfully. You can now log in with your new password.',
  });
});

/**
 * GET /api/auth/me
 * Return current authenticated user's profile.
 */
const getMe = catchAsync(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

module.exports = {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
  getMe,
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
};
