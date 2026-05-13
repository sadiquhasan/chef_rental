/**
 * Booking Routes
 * All booking-related endpoints
 */

const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { verifyToken } = require('../middleware/auth');
const { validateBooking, handleValidationErrors } = require('../middleware/validation');

/**
 * POST /api/bookings
 * Create new booking
 */
router.post('/', verifyToken, validateBooking, handleValidationErrors, bookingController.createBooking);

/**
 * GET /api/bookings/user
 * Get user bookings
 */
router.get('/user/bookings', verifyToken, bookingController.getUserBookings);

/**
 * GET /api/bookings/chef
 * Get chef bookings
 */
router.get('/chef/bookings', verifyToken, bookingController.getChefBookings);

/**
 * GET /api/bookings/:id
 * Get booking details
 */
router.get('/:id', verifyToken, bookingController.getBookingDetails);

/**
 * PATCH /api/bookings/:id/status
 * Update booking status
 */
router.patch('/:id/status', verifyToken, bookingController.updateStatus);

/**
 * PATCH /api/bookings/:id/accept
 * Accept booking (Chef)
 */
router.patch('/:id/accept', verifyToken, bookingController.acceptBooking);

/**
 * PATCH /api/bookings/:id/cancel
 * Cancel booking
 */
router.patch('/:id/cancel', verifyToken, bookingController.cancelBooking);

module.exports = router;
