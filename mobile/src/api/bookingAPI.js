/**
 * Booking API
 * Handles all booking-related API calls
 */

import apiClient from './apiClient';

const bookingAPI = {
  /**
   * Create new booking
   */
  createBooking: (bookingData) => {
    return apiClient.post('/bookings', bookingData);
  },

  /**
   * Get user bookings
   */
  getUserBookings: (params = {}) => {
    return apiClient.get('/bookings/user/bookings', { params });
  },

  /**
   * Get booking details
   */
  getBookingDetails: (bookingId) => {
    return apiClient.get(`/bookings/${bookingId}`);
  },

  /**
   * Update booking status
   */
  updateBookingStatus: (bookingId, status) => {
    return apiClient.patch(`/bookings/${bookingId}/status`, { status });
  },

  /**
   * Cancel booking
   */
  cancelBooking: (bookingId, reason) => {
    return apiClient.patch(`/bookings/${bookingId}/cancel`, { reason });
  },

  /**
   * Accept booking (Chef)
   */
  acceptBooking: (bookingId) => {
    return apiClient.patch(`/bookings/${bookingId}/accept`);
  },
};

export default bookingAPI;
