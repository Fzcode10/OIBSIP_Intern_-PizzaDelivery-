const { validationResult } = require('express-validator');

/**
 * Run after express-validator check() chains.
 * If there are validation errors, returns 400 with error details.
 * Otherwise calls next() to proceed to the controller.
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

module.exports = validateRequest;
