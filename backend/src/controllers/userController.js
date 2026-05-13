/**
 * User Controller
 * Handles user-related HTTP requests
 */

const userService = require('../services/userService');
const { successResponse, errorResponse, paginatedResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * Get user profile
 * GET /api/users/profile
 */
const getProfile = asyncHandler(async (req, res) => {
  const user = await userService.getUserProfile(req.user.userId);
  successResponse(res, 'Profile retrieved', user);
});

/**
 * Update user profile
 * PUT /api/users/profile
 */
const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateUserProfile(req.user.userId, req.body);
  successResponse(res, 'Profile updated', user);
});

/**
 * Add favorite chef
 * POST /api/users/favorites
 */
const addFavorite = asyncHandler(async (req, res) => {
  const { chefId } = req.body;
  const user = await userService.addFavoriteChef(req.user.userId, chefId);
  successResponse(res, 'Chef added to favorites', user);
});

/**
 * Remove favorite chef
 * DELETE /api/users/favorites/:chefId
 */
const removeFavorite = asyncHandler(async (req, res) => {
  const { chefId } = req.params;
  const user = await userService.removeFavoriteChef(req.user.userId, chefId);
  successResponse(res, 'Chef removed from favorites', user);
});

/**
 * Add address
 * POST /api/users/addresses
 */
const addAddress = asyncHandler(async (req, res) => {
  const user = await userService.addAddress(req.user.userId, req.body);
  successResponse(res, 'Address added', user);
});

/**
 * Get all users (Admin only)
 * GET /api/users
 */
const getAllUsers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const { users, total } = await userService.getAllUsers(page, limit);
  paginatedResponse(res, users, total, page, limit, 'Users retrieved');
});

module.exports = {
  getProfile,
  updateProfile,
  addFavorite,
  removeFavorite,
  addAddress,
  getAllUsers,
};
