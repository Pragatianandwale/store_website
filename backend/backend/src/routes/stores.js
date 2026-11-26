const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// Get all stores with user's ratings (normal users only)
router.get('/', auth, authorize('user'), storeController.getStores);

module.exports = router;
