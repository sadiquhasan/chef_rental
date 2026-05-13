/**
 * Database Configuration
 * Handles MongoDB connection and configuration
 */

const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    logger.info(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    logger.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  try {
    await mongoose.disconnect();
    logger.info('MongoDB connection closed');
    process.exit(0);
  } catch (error) {
    logger.error(`Error closing database connection: ${error.message}`);
    process.exit(1);
  }
});

module.exports = connectDB;
