/**
 * User Service
 * Business logic for user operations
 */

const User = require('../models/User');
const { CustomError } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

/**
 * Get user profile
 */
const getUserProfile = async (userId) => {
  try {
    const user = await User.findById(userId).populate('favoriteChefs');
    if (!user) {
      throw new CustomError('User not found', 404);
    }
    return user;
  } catch (error) {
    logger.error(`Get user profile error: ${error.message}`);
    throw error;
  }
};

/**
 * Update user profile
 */
const updateUserProfile = async (userId, updateData) => {
  try {
    const allowedFields = ['name', 'phone', 'profileImage', 'preferences'];
    const filteredData = {};

    allowedFields.forEach((field) => {
      if (updateData[field] !== undefined) {
        filteredData[field] = updateData[field];
      }
    });

    const user = await User.findByIdAndUpdate(userId, filteredData, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      throw new CustomError('User not found', 404);
    }

    return user;
  } catch (error) {
    logger.error(`Update user profile error: ${error.message}`);
    throw error;
  }
};

/**
 * Add favorite chef
 */
const addFavoriteChef = async (userId, chefId) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new CustomError('User not found', 404);
    }

    if (!user.favoriteChefs.includes(chefId)) {
      user.favoriteChefs.push(chefId);
      await user.save();
    }

    return user;
  } catch (error) {
    logger.error(`Add favorite chef error: ${error.message}`);
    throw error;
  }
};

/**
 * Remove favorite chef
 */
const removeFavoriteChef = async (userId, chefId) => {
  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $pull: { favoriteChefs: chefId } },
      { new: true }
    );

    if (!user) {
      throw new CustomError('User not found', 404);
    }

    return user;
  } catch (error) {
    logger.error(`Remove favorite chef error: ${error.message}`);
    throw error;
  }
};

/**
 * Add address
 */
const addAddress = async (userId, addressData) => {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new CustomError('User not found', 404);
    }

    user.addresses.push(addressData);
    await user.save();

    return user;
  } catch (error) {
    logger.error(`Add address error: ${error.message}`);
    throw error;
  }
};

/**
 * Get all users (Admin)
 */
const getAllUsers = async (page = 1, limit = 10) => {
  try {
    const skip = (page - 1) * limit;
    const users = await User.find()
      .skip(skip)
      .limit(limit)
      .select('-password');

    const total = await User.countDocuments();

    return { users, total, page, limit };
  } catch (error) {
    logger.error(`Get all users error: ${error.message}`);
    throw error;
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  addFavoriteChef,
  removeFavoriteChef,
  addAddress,
  getAllUsers,
};
