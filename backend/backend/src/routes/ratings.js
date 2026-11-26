const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { ratingValidation } = require('../validators/ratingValidator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// All routes require authentication and user role
router.use(auth);
router.use(authorize('user'));

// Rating routes
router.post('/', ratingValidation, validate, ratingController.createRating);
router.put('/:id', validate, ratingController.updateRating);
router.get('/my-ratings', ratingController.getMyRatings);

module.exports = router;
