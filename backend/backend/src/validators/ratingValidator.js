const { body } = require('express-validator');

const ratingValidation = [
  body('store_id')
    .isInt({ min: 1 })
    .withMessage('Valid store_id is required'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5')
];

module.exports = {
  ratingValidation
};
