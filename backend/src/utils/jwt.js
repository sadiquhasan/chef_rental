/**
 * JWT Utility
 * Token generation and verification
 */

const jwt = require('jsonwebtoken');
const logger = require('./logger');

/**
 * Generate access token
 */
const generateAccessToken = (userId, role) => {
  try {
    const token = jwt.sign(
      { userId, role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
    return token;
  } catch (error) {
    logger.error(`Error generating access token: ${error.message}`);
    throw error;
  }
};

/**
 * Generate refresh token
 */
const generateRefreshToken = (userId) => {
  try {
    const token = jwt.sign(
      { userId },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRE || '30d' }
    );
    return token;
  } catch (error) {
    logger.error(`Error generating refresh token: ${error.message}`);
    throw error;
  }
};

/**
 * Verify token
 */
const verifyToken = (token, secret = process.env.JWT_SECRET) => {
  try {
    return jwt.verify(token, secret);
  } catch (error) {
    logger.error(`Error verifying token: ${error.message}`);
    throw error;
  }
};

/**
 * Generate both tokens
 */
const generateTokens = (userId, role) => {
  return {
    accessToken: generateAccessToken(userId, role),
    refreshToken: generateRefreshToken(userId),
  };
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
  generateTokens,
};
