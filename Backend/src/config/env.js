/**
 * Centralized environment variable loader.
 * Fails fast at startup if any required variable is missing.
 */
require('dotenv').config();

const REQUIRED_VARS = [
  'MONGODB_URI',
  'JWT_SECRET',
  'JWT_ADMIN_SECRET',
];

// Validate required vars on startup
const missing = REQUIRED_VARS.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.error(`[ENV] Missing required environment variables: ${missing.join(', ')}`);
  console.error('[ENV] Copy backend/.env.example to backend/.env and fill in the values.');
  process.exit(1);
}

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || 'http://localhost:3000',

  MONGODB_URI: process.env.MONGODB_URI,

  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  JWT_ADMIN_SECRET: process.env.JWT_ADMIN_SECRET,

  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS,
  EMAIL_FROM: process.env.EMAIL_FROM || 'Pizza App <no-reply@example.com>',
  ADMIN_ALERT_EMAIL: process.env.ADMIN_ALERT_EMAIL || 'admin@example.com',

  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,

  LOW_STOCK_CHECK_CRON: process.env.LOW_STOCK_CHECK_CRON || '*/30 * * * *',

  SEED_ADMIN_EMAIL: process.env.SEED_ADMIN_EMAIL || 'admin@pizzaapp.com',
  SEED_ADMIN_PASSWORD: process.env.SEED_ADMIN_PASSWORD || 'Admin@123456',
  SEED_ADMIN_NAME: process.env.SEED_ADMIN_NAME || 'Pizza Admin',
};
