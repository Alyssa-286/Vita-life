const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Database Connection Configuration
 * 
 * This file handles the connection to MongoDB Atlas.
 * We use Mongoose as an ODM (Object Data Mapper) to interact with MongoDB.
 * 
 * AWT Concept: This is the persistence layer that connects to the database.
 */

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
