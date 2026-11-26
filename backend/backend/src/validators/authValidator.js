const { body } = require('express-validator');

// Password must be 8-16 characters with at least one uppercase and one special character
const passwordValidation = body('password')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be 8-16 characters long')
  .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/)
  .withMessage('Password must contain at least one uppercase letter and one special character (!@#$%^&*)');

// Name must be 20-60 characters
const nameValidation = body('name')
  .trim()
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be 20-60 characters long');

// Address max 400 characters
const addressValidation = body('address')
  .trim()
  .isLength({ max: 400 })
  .withMessage('Address must not exceed 400 characters');

// Email validation
const emailValidation = body('email')
  .isEmail()
  .withMessage('Please provide a valid email address')
  .normalizeEmail();

const signupValidation = [
  nameValidation,
  emailValidation,
  addressValidation,
  passwordValidation
];

const loginValidation = [
  emailValidation,
  body('password').notEmpty().withMessage('Password is required')
];

const changePasswordValidation = [
  body('oldPassword').notEmpty().withMessage('Old password is required'),
  passwordValidation
];

module.exports = {
  signupValidation,
  loginValidation,
  changePasswordValidation
};
