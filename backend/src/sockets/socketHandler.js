/**
 * Socket.IO Configuration
 * Handles real-time features like live tracking, notifications, chat
 */

const logger = require('../utils/logger');

const socketHandler = (io) => {
  io.on('connection', (socket) => {
    logger.info(`New socket connection: ${socket.id}`);

    /**
     * Event: User joins booking room
     * Allows real-time updates for specific bookings
     */
    socket.on('join_booking', (bookingId) => {
      socket.join(`booking_${bookingId}`);
      logger.info(`Socket ${socket.id} joined booking room: ${bookingId}`);
    });

    /**
     * Event: Chef updates location
     * Broadcast live location to all users viewing the booking
     */
    socket.on('chef_location_update', (data) => {
      const { bookingId, latitude, longitude } = data;
      io.to(`booking_${bookingId}`).emit('chef_location_changed', {
        latitude,
        longitude,
        timestamp: new Date(),
      });
      logger.info(`Chef location updated for booking: ${bookingId}`);
    });

    /**
     * Event: Booking status changed
     * Notify all relevant parties about status changes
     */
    socket.on('booking_status_changed', (data) => {
      const { bookingId, status } = data;
      io.to(`booking_${bookingId}`).emit('status_update', {
        status,
        timestamp: new Date(),
      });
      logger.info(`Booking ${bookingId} status changed to: ${status}`);
    });

    /**
     * Event: Send notification
     * Send real-time notification to specific user
     */
    socket.on('send_notification', (data) => {
      const { userId, message, type } = data;
      io.to(`user_${userId}`).emit('notification', {
        message,
        type,
        timestamp: new Date(),
      });
      logger.info(`Notification sent to user: ${userId}`);
    });

    /**
     * Event: Send chat message
     * Send message in booking chat
     */
    socket.on('send_message', (data) => {
      const { bookingId, senderId, message } = data;
      io.to(`booking_${bookingId}`).emit('message_received', {
        senderId,
        message,
        timestamp: new Date(),
      });
      logger.info(`Message sent in booking: ${bookingId}`);
    });

    /**
     * Event: Join user room
     * Join specific user's notification room
     */
    socket.on('join_user_room', (userId) => {
      socket.join(`user_${userId}`);
      logger.info(`Socket ${socket.id} joined user room: ${userId}`);
    });

    /**
     * Event: Disconnect
     * Clean up when socket disconnects
     */
    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id}`);
    });

    /**
     * Error handler
     */
    socket.on('error', (error) => {
      logger.error(`Socket error: ${error}`);
    });
  });

  return io;
};

module.exports = socketHandler;
