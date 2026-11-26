const express = require('express');
const router = express.Router();
const { getDashboard, getRatings } = require('../controllers/storeOwnerController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// All store owner routes require authentication and store_owner role
router.use(authenticate);
router.use(authorize('store_owner'));

// Dashboard
router.get('/dashboard', getDashboard);

// Get ratings
router.get('/ratings', getRatings);

module.exports = router;
