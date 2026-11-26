const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { signupValidation, loginValidation, changePasswordValidation } = require('../validators/authValidator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');

// Public routes
router.post('/signup', signupValidation, validate, authController.signup);
router.post('/login', loginValidation, validate, authController.login);

// Protected route
router.put('/change-password', auth, changePasswordValidation, validate, authController.changePassword);

module.exports = router;
