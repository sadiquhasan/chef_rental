/**
 * Authentication Controller
 * Handles auth-related HTTP requests
 */

const authService = require('../services/authService');
const { successResponse, errorResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * Register user
 * POST /api/auth/register
 */
const register = asyncHandler(async (req, res) => {
  const user = await authService.register(req.body);
  successResponse(res, 'User registered successfully', user, 201);
});

/**
 * Login user
 * POST /api/auth/login
 */
const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  successResponse(res, 'Login successful', result);
});

/**
 * Refresh token
 * POST /api/auth/refresh-token
 */
const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return errorResponse(res, 'Refresh token required', 400);
  }
  const tokens = await authService.refreshAccessToken(refreshToken);
  successResponse(res, 'Token refreshed', tokens);
});

/**
 * Forgot password
 * POST /api/auth/forgot-password
 */
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await authService.forgotPassword(email);
  successResponse(res, result.message, null);
});

/**
 * Reset password
 * POST /api/auth/reset-password
 */
const resetPassword = asyncHandler(async (req, res) => {
  const { resetToken, newPassword } = req.body;
  const result = await authService.resetPassword(resetToken, newPassword);
  successResponse(res, result.message, null);
});

/**
 * Logout
 * POST /api/auth/logout
 */
const logout = asyncHandler(async (req, res) => {
  successResponse(res, 'Logged out successfully', null);
});

module.exports = {
  register,
  login,
  refreshToken,
  forgotPassword,
  resetPassword,
  logout,
};
