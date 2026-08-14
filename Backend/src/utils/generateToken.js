const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { JWT_SECRET, JWT_EXPIRES_IN, JWT_ADMIN_SECRET } = require('../config/env');

/**
 * Generate a signed JWT for a regular user.
 * Payload includes id and role='user'.
 */
const generateUserToken = (userId) => {
  return jwt.sign({ id: userId, role: 'user' }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

/**
 * Generate a signed JWT for an admin.
 * Uses a separate secret and explicitly sets role='admin'.
 */
const generateAdminToken = (adminId) => {
  return jwt.sign({ id: adminId, role: 'admin' }, JWT_ADMIN_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

/**
 * Generate a cryptographically random token (raw) and its SHA-256 hash.
 * The raw token is sent to the user (email link); the hash is stored in DB.
 * This way, even if the DB is compromised, tokens cannot be used directly.
 */
const generateSecureToken = () => {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  return { rawToken, tokenHash };
};

/**
 * Hash a raw token for DB lookup comparison.
 */
const hashToken = (rawToken) => {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
};

module.exports = { generateUserToken, generateAdminToken, generateSecureToken, hashToken };
