const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { JWT_ADMIN_SECRET } = require('../config/env');

/**
 * Verifies the Bearer JWT in the Authorization header using the ADMIN secret.
 * Completely separate from authMiddleware — uses a different JWT secret
 * so user tokens cannot be used to access admin routes even if role is tampered.
 *
 * On success, attaches req.admin = { id, name, email }.
 */
const adminMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Admin authentication required.',
      });
    }

    const token = authHeader.split(' ')[1];

    // This will throw if the token was signed with JWT_SECRET (user token)
    const decoded = jwt.verify(token, JWT_ADMIN_SECRET);

    if (decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required.',
      });
    }

    const admin = await Admin.findById(decoded.id).select('-passwordHash');
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin account no longer exists.',
      });
    }

    req.admin = admin;
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = adminMiddleware;
