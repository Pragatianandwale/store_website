const express = require('express');
const router = express.Router();
const { getStores, searchStores } = require('../controllers/storeController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// All store routes require authentication and user role
router.use(authenticate);
router.use(authorize('user'));

// Get all stores
router.get('/', getStores);

// Search stores
router.get('/search', searchStores);

module.exports = router;
