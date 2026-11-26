const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getDashboard,
  createUser,
  getUsers,
  getUserById,
  createStore,
  getStores,
  getStoreById
} = require('../controllers/adminController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const { validationRules, handleValidationErrors } = require('../middleware/validate');

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard', getDashboard);

// User management
router.post(
  '/users',
  [
    validationRules.name,
    validationRules.email,
    validationRules.password,
    validationRules.address,
    validationRules.role,
    handleValidationErrors
  ],
  createUser
);

router.get('/users', getUsers);
router.get('/users/:id', getUserById);

// Store management
router.post(
  '/stores',
  [
    body('user_id').isInt().withMessage('Valid user ID is required'),
    validationRules.name,
    validationRules.email,
    validationRules.address,
    handleValidationErrors
  ],
  createStore
);

router.get('/stores', getStores);
router.get('/stores/:id', getStoreById);

module.exports = router;
