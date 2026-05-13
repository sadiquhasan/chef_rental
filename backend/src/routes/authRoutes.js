/**
 * Authentication Routes
 * All authentication-related endpoints
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegister, validateLogin, handleValidationErrors } = require('../middleware/validation');

/**
 * POST /api/auth/register
 * Register a new user
 */
router.post('/register', validateRegister, handleValidationErrors, authController.register);

/**
 * POST /api/auth/login
 * User login
 */
router.post('/login', validateLogin, handleValidationErrors, authController.login);

/**
 * POST /api/auth/refresh-token
 * Refresh access token
 */
router.post('/refresh-token', authController.refreshToken);

/**
 * POST /api/auth/forgot-password
 * Request password reset
 */
router.post('/forgot-password', authController.forgotPassword);

/**
 * POST /api/auth/reset-password
 * Reset password with token
 */
router.post('/reset-password', authController.resetPassword);

/**
 * POST /api/auth/logout
 * User logout
 */
router.post('/logout', authController.logout);

module.exports = router;
