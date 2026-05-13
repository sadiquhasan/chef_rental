/**
 * Booking Controller
 * Handles booking-related HTTP requests
 */

const bookingService = require('../services/bookingService');
const { successResponse, errorResponse, paginatedResponse } = require('../utils/response');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * Create booking
 * POST /api/bookings
 */
const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(req.body, req.user.userId);
  successResponse(res, 'Booking created successfully', booking, 201);
});

/**
 * Get user bookings
 * GET /api/bookings/user
 */
const getUserBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const { bookings, total } = await bookingService.getUserBookings(req.user.userId, page, limit);
  paginatedResponse(res, bookings, total, page, limit, 'Bookings retrieved');
});

/**
 * Get chef bookings
 * GET /api/bookings/chef
 */
const getChefBookings = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const { bookings, total } = await bookingService.getChefBookings(req.user.userId, page, limit);
  paginatedResponse(res, bookings, total, page, limit, 'Chef bookings retrieved');
});

/**
 * Get booking details
 * GET /api/bookings/:id
 */
const getBookingDetails = asyncHandler(async (req, res) => {
  const booking = await bookingService.getBookingDetails(req.params.id);
  successResponse(res, 'Booking details retrieved', booking);
});

/**
 * Update booking status
 * PATCH /api/bookings/:id/status
 */
const updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await bookingService.updateBookingStatus(req.params.id, status);
  successResponse(res, 'Booking status updated', booking);
});

/**
 * Accept booking
 * PATCH /api/bookings/:id/accept
 */
const acceptBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.acceptBooking(req.params.id, req.user.userId);
  successResponse(res, 'Booking accepted', booking);
});

/**
 * Cancel booking
 * PATCH /api/bookings/:id/cancel
 */
const cancelBooking = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  const booking = await bookingService.cancelBooking(req.params.id, reason);
  successResponse(res, 'Booking cancelled', booking);
});

module.exports = {
  createBooking,
  getUserBookings,
  getChefBookings,
  getBookingDetails,
  updateStatus,
  acceptBooking,
  cancelBooking,
};
