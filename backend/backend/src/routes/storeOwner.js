const express = require('express');
const router = express.Router();
const storeOwnerController = require('../controllers/storeOwnerController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// All routes require authentication and store_owner role
router.use(auth);
router.use(authorize('store_owner'));

// Dashboard
router.get('/dashboard', storeOwnerController.getDashboard);

module.exports = router;
