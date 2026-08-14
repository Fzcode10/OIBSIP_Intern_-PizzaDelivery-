const nodemailer = require('nodemailer');
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM, CLIENT_ORIGIN } = require('../config/env');

// Create reusable transporter (lazy — only connects when first email is sent)
const createTransporter = () => {
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465, // true for port 465, false for 587
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
};

/**
 * Send email verification link to newly registered user.
 * @param {string} toEmail - recipient email
 * @param {string} userName - recipient display name
 * @param {string} rawToken - the raw (unhashed) verification token
 */
const sendVerificationEmail = async (toEmail, userName, rawToken) => {
  const verifyUrl = `${CLIENT_ORIGIN}/auth/verify-email/${rawToken}`;
  const transporter = createTransporter();

  await transporter.sendMail({
    from: EMAIL_FROM,
    to: toEmail,
    subject: '✅ Verify Your Pizza App Account',
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 24px; border: 1px solid #f0d9c8; border-radius: 12px;">
        <h2 style="color: #e74c3c;">Welcome to Pizza App, ${userName}! 🍕</h2>
        <p>Please verify your email address to activate your account and enjoy express checkout, order tracking, and exclusive deals.</p>
        <a href="${verifyUrl}" style="display:inline-block; margin-top:16px; padding:12px 24px; background:#e74c3c; color:white; text-decoration:none; border-radius:50px; font-weight:bold;">
          Verify My Email
        </a>
        <p style="margin-top:20px; font-size:12px; color:#999;">This link expires in 24 hours. If you didn't create an account, you can safely ignore this email.</p>
        <p style="font-size:12px; color:#bbb;">Or copy this URL: ${verifyUrl}</p>
      </div>
    `,
  });
};

/**
 * Send password reset link.
 * @param {string} toEmail
 * @param {string} userName
 * @param {string} rawToken - unhashed reset token
 */
const sendPasswordResetEmail = async (toEmail, userName, rawToken) => {
  const resetUrl = `${CLIENT_ORIGIN}/auth/reset-password/${rawToken}`;
  const transporter = createTransporter();

  await transporter.sendMail({
    from: EMAIL_FROM,
    to: toEmail,
    subject: '🔑 Reset Your Pizza App Password',
    html: `
      <div style="font-family: sans-serif; max-width: 500px; margin: auto; padding: 24px; border: 1px solid #f0d9c8; border-radius: 12px;">
        <h2 style="color: #e74c3c;">Password Reset Request</h2>
        <p>Hi ${userName}, we received a request to reset your password.</p>
        <a href="${resetUrl}" style="display:inline-block; margin-top:16px; padding:12px 24px; background:#e74c3c; color:white; text-decoration:none; border-radius:50px; font-weight:bold;">
          Reset My Password
        </a>
        <p style="margin-top:20px; font-size:12px; color:#999;">This link expires in 1 hour. If you didn't request this, ignore this email — your password won't change.</p>
        <p style="font-size:12px; color:#bbb;">Or copy this URL: ${resetUrl}</p>
      </div>
    `,
  });
};

/**
 * Send a batched low-stock alert to the admin email.
 * @param {Array} lowStockItems - array of Inventory documents below threshold
 */
const sendLowStockAlert = async (lowStockItems) => {
  const { ADMIN_ALERT_EMAIL } = require('../config/env');
  const transporter = createTransporter();

  const itemRows = lowStockItems
    .map(
      (item) =>
        `<tr>
          <td style="padding:8px; border-bottom:1px solid #f5e6d8;">${item.name}</td>
          <td style="padding:8px; border-bottom:1px solid #f5e6d8; text-transform:capitalize;">${item.category}</td>
          <td style="padding:8px; border-bottom:1px solid #f5e6d8; color:#e74c3c; font-weight:bold;">${item.stockQuantity} ${item.unit}</td>
          <td style="padding:8px; border-bottom:1px solid #f5e6d8;">${item.lowStockThreshold} ${item.unit}</td>
        </tr>`
    )
    .join('');

  await transporter.sendMail({
    from: EMAIL_FROM,
    to: ADMIN_ALERT_EMAIL,
    subject: `⚠️ Low Stock Alert — ${lowStockItems.length} item(s) need restocking`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #f0d9c8; border-radius: 12px;">
        <h2 style="color: #e74c3c;">⚠️ Pizza App — Low Stock Alert</h2>
        <p>The following inventory items are below their low-stock threshold and need immediate restocking:</p>
        <table style="width:100%; border-collapse:collapse; margin-top:16px; font-size:14px;">
          <thead>
            <tr style="background:#fff4e8;">
              <th style="padding:10px; text-align:left; border-bottom:2px solid #e74c3c;">Item</th>
              <th style="padding:10px; text-align:left; border-bottom:2px solid #e74c3c;">Category</th>
              <th style="padding:10px; text-align:left; border-bottom:2px solid #e74c3c;">Current Stock</th>
              <th style="padding:10px; text-align:left; border-bottom:2px solid #e74c3c;">Threshold</th>
            </tr>
          </thead>
          <tbody>${itemRows}</tbody>
        </table>
        <p style="margin-top:20px; font-size:12px; color:#999;">This is an automated alert from your Pizza App inventory system. Next check in 30 minutes.</p>
      </div>
    `,
  });
};

module.exports = { sendVerificationEmail, sendPasswordResetEmail, sendLowStockAlert };
