/**
 * User Routes
 * All user-related endpoints
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, authorize } = require('../middleware/auth');
const { validateUserProfile, handleValidationErrors } = require('../middleware/validation');
const { USER_ROLES } = require('../constants');

/**
 * GET /api/users/profile
 * Get authenticated user profile
 */
router.get('/profile', verifyToken, userController.getProfile);

/**
 * PUT /api/users/profile
 * Update user profile
 */
router.put(
  '/profile',
  verifyToken,
  validateUserProfile,
  handleValidationErrors,
  userController.updateProfile
);

/**
 * POST /api/users/favorites
 * Add chef to favorites
 */
router.post('/favorites', verifyToken, userController.addFavorite);

/**
 * DELETE /api/users/favorites/:chefId
 * Remove chef from favorites
 */
router.delete('/favorites/:chefId', verifyToken, userController.removeFavorite);

/**
 * POST /api/users/addresses
 * Add new address
 */
router.post('/addresses', verifyToken, userController.addAddress);

/**
 * GET /api/users
 * Get all users (Admin only)
 */
router.get('/', verifyToken, authorize([USER_ROLES.ADMIN]), userController.getAllUsers);

module.exports = router;
