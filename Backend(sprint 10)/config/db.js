const mongoose = require('mongoose');

/**
 * Connect to MongoDB Atlas.
 * The connection string comes from the environment, never from source code.
 * Throws on failure so the server can refuse to start.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is missing. Add it to your .env file.');
  }

  try {
    const connection = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
