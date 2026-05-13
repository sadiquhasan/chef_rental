/**
 * Booking Service
 * Business logic for booking operations
 */

const Booking = require('../models/Booking');
const Chef = require('../models/Chef');
const User = require('../models/User');
const { CustomError } = require('../middleware/errorHandler');
const { BOOKING_STATUS, PAGINATION } = require('../constants');
const logger = require('../utils/logger');

/**
 * Create booking
 */
const createBooking = async (bookingData, userId) => {
  try {
    const { chefId, bookingDate, duration, numberOfPeople, totalAmount } = bookingData;

    // Check chef exists
    const chef = await Chef.findById(chefId);
    if (!chef) {
      throw new CustomError('Chef not found', 404);
    }

    // Create booking
    const booking = new Booking({
      userId,
      chefId,
      bookingStatus: BOOKING_STATUS.PENDING,
      ...bookingData,
    });

    await booking.save();
    await booking.populate('chefId', 'name profileImage ratings');

    logger.info(`Booking created: ${booking._id}`);

    return booking;
  } catch (error) {
    logger.error(`Create booking error: ${error.message}`);
    throw error;
  }
};

/**
 * Get user bookings
 */
const getUserBookings = async (userId, page = 1, limit = PAGINATION.DEFAULT_LIMIT) => {
  try {
    const skip = (page - 1) * limit;

    const bookings = await Booking.find({ userId })
      .populate('chefId', 'name profileImage ratings')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Booking.countDocuments({ userId });

    return { bookings, total, page, limit };
  } catch (error) {
    logger.error(`Get user bookings error: ${error.message}`);
    throw error;
  }
};

/**
 * Get chef bookings
 */
const getChefBookings = async (chefId, page = 1, limit = PAGINATION.DEFAULT_LIMIT) => {
  try {
    const skip = (page - 1) * limit;

    const bookings = await Booking.find({ chefId })
      .populate('userId', 'name phone profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Booking.countDocuments({ chefId });

    return { bookings, total, page, limit };
  } catch (error) {
    logger.error(`Get chef bookings error: ${error.message}`);
    throw error;
  }
};

/**
 * Get booking details
 */
const getBookingDetails = async (bookingId) => {
  try {
    const booking = await Booking.findById(bookingId)
      .populate('userId', 'name phone email profileImage')
      .populate('chefId', 'name phone profileImage ratings');

    if (!booking) {
      throw new CustomError('Booking not found', 404);
    }

    return booking;
  } catch (error) {
    logger.error(`Get booking details error: ${error.message}`);
    throw error;
  }
};

/**
 * Update booking status
 */
const updateBookingStatus = async (bookingId, newStatus) => {
  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      throw new CustomError('Booking not found', 404);
    }

    booking.bookingStatus = newStatus;

    if (newStatus === BOOKING_STATUS.IN_PROGRESS) {
      booking.startTime = new Date();
    } else if (newStatus === BOOKING_STATUS.COMPLETED) {
      booking.endTime = new Date();
    }

    await booking.save();

    logger.info(`Booking ${bookingId} status updated to ${newStatus}`);

    return booking;
  } catch (error) {
    logger.error(`Update booking status error: ${error.message}`);
    throw error;
  }
};

/**
 * Accept booking (Chef)
 */
const acceptBooking = async (bookingId, chefId) => {
  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      throw new CustomError('Booking not found', 404);
    }

    if (booking.chefId.toString() !== chefId) {
      throw new CustomError('Unauthorized', 403);
    }

    booking.bookingStatus = BOOKING_STATUS.ACCEPTED;
    await booking.save();

    logger.info(`Booking ${bookingId} accepted by chef ${chefId}`);

    return booking;
  } catch (error) {
    logger.error(`Accept booking error: ${error.message}`);
    throw error;
  }
};

/**
 * Cancel booking
 */
const cancelBooking = async (bookingId, cancellationReason) => {
  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      throw new CustomError('Booking not found', 404);
    }

    if (booking.bookingStatus === BOOKING_STATUS.COMPLETED || booking.bookingStatus === BOOKING_STATUS.CANCELLED) {
      throw new CustomError('Cannot cancel completed or already cancelled booking', 400);
    }

    booking.bookingStatus = BOOKING_STATUS.CANCELLED;
    booking.cancellationReason = cancellationReason;
    booking.cancellationTime = new Date();

    await booking.save();

    logger.info(`Booking ${bookingId} cancelled`);

    return booking;
  } catch (error) {
    logger.error(`Cancel booking error: ${error.message}`);
    throw error;
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getChefBookings,
  getBookingDetails,
  updateBookingStatus,
  acceptBooking,
  cancelBooking,
};
