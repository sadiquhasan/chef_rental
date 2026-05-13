/**
 * Server Initialization
 * Main server entry point with Socket.IO setup
 */

const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/database');
const socketHandler = require('./src/sockets/socketHandler');
const logger = require('./src/utils/logger');

// Ensure logs directory exists
const fs = require('fs');
const path = require('path');
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Create HTTP server
const server = http.createServer(app);

// Setup Socket.IO
const io = socketIo(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    credentials: true,
  },
});

// Handle Socket.IO connections
socketHandler(io);

// Attach io to app for use in routes
app.locals.io = io;

// Connect to database
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    logger.info('Database connected successfully');

    // Start server
    server.listen(PORT, () => {
      logger.info(`
        ╔════════════════════════════════════════╗
        ║   Chef Booking Application Server      ║
        ╠════════════════════════════════════════╣
        ║ Environment: ${NODE_ENV.padEnd(27)} ║
        ║ Server running on port: ${PORT.toString().padEnd(21)} ║
        ║ Socket.IO enabled for real-time updates║
        ╚════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error(`Unhandled Rejection at ${promise}: ${reason}`);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error(`Uncaught Exception: ${error.message}`);
  process.exit(1);
});

// Start server
startServer();

module.exports = server;
