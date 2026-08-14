const mongoose = require('mongoose');
const { MONGODB_URI } = require('./env');

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      // These options are defaults in Mongoose 8+ but kept for clarity
      serverSelectionTimeoutMS: 10000,
    });
    isConnected = true;
    console.log(`[DB] MongoDB Atlas connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`[DB] Connection failed: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
