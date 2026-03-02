const express = require('express');
const userController = require('../controllers/user.controller');
const { requireAuth, requireRole } = require('../middlewares/auth');
const { updateUserValidation, handleValidationErrors } = require('../middlewares/validate');

const router = express.Router();

// Get all users with filtering, pagination, sorting
router.get('/', requireAuth, userController.getUsers);

// Update user with validation
router.patch(
  '/:id',
  requireAuth,
  updateUserValidation,
  handleValidationErrors,
  userController.updateUser
);

// Delete user (only admin)
router.delete('/:id', requireAuth, requireRole('admin'), userController.deleteUser);

module.exports = router;