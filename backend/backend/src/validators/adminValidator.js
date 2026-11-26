const { body } = require('express-validator');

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

// Password validation
const passwordValidation = body('password')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be 8-16 characters long')
  .matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*])/)
  .withMessage('Password must contain at least one uppercase letter and one special character (!@#$%^&*)');

// Email validation
const emailValidation = body('email')
  .isEmail()
  .withMessage('Please provide a valid email address')
  .normalizeEmail();

const createUserValidation = [
  nameValidation,
  emailValidation,
  addressValidation,
  passwordValidation,
  body('role')
    .isIn(['admin', 'user', 'store_owner'])
    .withMessage('Role must be admin, user, or store_owner')
];

const createStoreValidation = [
  nameValidation,
  emailValidation,
  addressValidation,
  body('user_id')
    .isInt({ min: 1 })
    .withMessage('Valid user_id is required')
];

module.exports = {
  createUserValidation,
  createStoreValidation
};
