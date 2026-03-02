const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.requireAuth = catchAsync(async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return next(new AppError('No token provided', 401));

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded;
  next();
});

exports.requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) {
    return next(new AppError('Forbidden: insufficient role', 403));
  }
  next();
};


const express = require('express');
const authController = require('../controllers/auth.controller');
const { registerValidation, handleValidationErrors } = require('../middlewares/validate');

const router = express.Router();

router.post('/register', registerValidation, handleValidationErrors, authController.register);
router.post('/login', authController.login);

module.exports = router;