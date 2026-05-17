const { validationResult } = require('express-validator');
const mongoose = require('mongoose');

/**
 * Middleware that checks for express-validator validation errors.
 * Returns 400 with the first error message if validation fails.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      data: errors.array()
    });
  }
  next();
};

/**
 * Middleware that validates a MongoDB ObjectId from req.params.id.
 * Returns 400 if the ID format is invalid.
 */
const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid ID format',
      data: null
    });
  }
  next();
};

module.exports = { handleValidationErrors, validateObjectId };
