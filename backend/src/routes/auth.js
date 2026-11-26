const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { signup, login, changePassword } = require('../controllers/authController');
const authenticate = require('../middleware/auth');
const { validationRules, handleValidationErrors } = require('../middleware/validate');

// Signup route (normal users only)
router.post(
  '/signup',
  [
    validationRules.name,
    validationRules.email,
    validationRules.password,
    validationRules.address,
    handleValidationErrors
  ],
  signup
);

// Login route (all users)
router.post(
  '/login',
  [
    validationRules.email,
    body('password').notEmpty().withMessage('Password is required'),
    handleValidationErrors
  ],
  login
);

// Change password route (authenticated users)
router.post(
  '/change-password',
  authenticate,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    validationRules.password.withMessage('New password must be between 8 and 16 characters with at least one uppercase letter and one special character'),
    handleValidationErrors
  ],
  changePassword
);

module.exports = router;
