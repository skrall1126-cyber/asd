const express = require('express');
const authController = require('../controllers/authController.js');
const { registerValidation, handleValidationErrors } = require('../middlewares/validate');

const router = express.Router();

// Register endpoint with validation
router.post(
  '/register',
  registerValidation,
  handleValidationErrors,
  authController.register
);

// Login endpoint
router.post('/login', authController.login);

module.exports = router;