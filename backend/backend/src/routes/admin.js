const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { createUserValidation, createStoreValidation } = require('../validators/adminValidator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// All routes require authentication and admin role
router.use(auth);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// User management
router.post('/users', createUserValidation, validate, adminController.createUser);
router.get('/users', adminController.getUsers);
router.get('/users/:id', adminController.getUserById);

// Store management
router.post('/stores', createStoreValidation, validate, adminController.createStore);
router.get('/stores', adminController.getStores);
router.get('/stores/:id', adminController.getStoreById);

module.exports = router;
