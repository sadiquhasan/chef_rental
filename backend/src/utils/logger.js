/**
 * Simple Logger Utility
 * Replaces winston with basic console logging to avoid dependency chain issues
 */

const getTimestamp = () => new Date().toISOString();

const logger = {
  info: (message) => {
    console.log(`[INFO] ${getTimestamp()} - ${message}`);
  },
  error: (message, error) => {
    console.error(`[ERROR] ${getTimestamp()} - ${message}`);
    if (error) console.error(error);
  },
  warn: (message) => {
    console.warn(`[WARN] ${getTimestamp()} - ${message}`);
  },
  debug: (message) => {
    if (process.env.DEBUG) {
      console.log(`[DEBUG] ${getTimestamp()} - ${message}`);
    }
  },
};

module.exports = logger;
