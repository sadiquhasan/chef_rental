/**
 * Authentication Service
 * Business logic for authentication operations
 */

const User = require('../models/User');
const { generateTokens } = require('../utils/jwt');
const { CustomError } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

/**
 * User registration
 */
const register = async (userData) => {
  try {
    const { name, email, phone, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      throw new CustomError('User already exists with this email or phone', 409);
    }

    // Create new user
    const newUser = new User({
      name,
      email,
      phone,
      password,
    });

    await newUser.save();

    const { accessToken, refreshToken } = generateTokens(newUser._id, newUser.role);

    return {
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      accessToken,
      refreshToken,
    };
  } catch (error) {
    logger.error(`Registration error: ${error.message}`);
    throw error;
  }
};

/**
 * User login
 */
const login = async (credentials) => {
  try {
    const { email, password } = credentials;

    // Find user and select password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new CustomError('Invalid email or password', 401);
    }

    // Verify password
    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      throw new CustomError('Invalid email or password', 401);
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    const { accessToken, refreshToken } = generateTokens(user._id, user.role);

    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
      refreshToken,
    };
  } catch (error) {
    logger.error(`Login error: ${error.message}`);
    throw error;
  }
};

/**
 * Refresh token
 */
const refreshAccessToken = async (refreshToken) => {
  try {
    const { verifyToken } = require('../utils/jwt');
    const decoded = verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET);

    const user = await User.findById(decoded.userId);
    if (!user) {
      throw new CustomError('User not found', 404);
    }

    const tokens = generateTokens(user._id, user.role);
    return tokens;
  } catch (error) {
    logger.error(`Token refresh error: ${error.message}`);
    throw new CustomError('Invalid refresh token', 401);
  }
};

/**
 * Forgot password
 */
const forgotPassword = async (email) => {
  try {
    const user = await User.findOne({ email });
    if (!user) {
      throw new CustomError('User not found', 404);
    }

    // Generate token
    const resetToken = require('crypto').randomBytes(20).toString('hex');
    user.verificationToken = resetToken;
    user.verificationTokenExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

    await user.save();

    // TODO: Send email with reset token
    logger.info(`Password reset token sent for ${email}`);

    return {
      message: 'Password reset token sent to email',
    };
  } catch (error) {
    logger.error(`Forgot password error: ${error.message}`);
    throw error;
  }
};

/**
 * Reset password
 */
const resetPassword = async (resetToken, newPassword) => {
  try {
    const user = await User.findOne({
      verificationToken: resetToken,
      verificationTokenExpires: { $gt: Date.now() },
    });

    if (!user) {
      throw new CustomError('Invalid or expired reset token', 400);
    }

    user.password = newPassword;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;

    await user.save();

    logger.info(`Password reset successful for ${user.email}`);

    return {
      message: 'Password reset successful',
    };
  } catch (error) {
    logger.error(`Reset password error: ${error.message}`);
    throw error;
  }
};

module.exports = {
  register,
  login,
  refreshAccessToken,
  forgotPassword,
  resetPassword,
};
