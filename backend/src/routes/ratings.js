const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { submitRating, updateRating, getMyRatings } = require('../controllers/ratingController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { validationRules, handleValidationErrors } = require('../middleware/validate');

// All rating routes require authentication and user role
router.use(authenticate);
router.use(authorize('user'));

// Submit rating
router.post(
  '/',
  [
    body('store_id').isInt().withMessage('Valid store ID is required'),
    validationRules.rating,
    handleValidationErrors
  ],
  submitRating
);

// Update rating
router.put(
  '/:id',
  [
    validationRules.rating,
    handleValidationErrors
  ],
  updateRating
);

// Get my ratings
router.get('/my-ratings', getMyRatings);

module.exports = router;
