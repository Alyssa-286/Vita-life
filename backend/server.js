require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/database');
const donorRoutes = require('./routes/donorRoutes');

/**
 * Express Server Setup
 * 
 * This is the main entry point of the backend.
 * It:
 * 1. Connects to MongoDB
 * 2. Sets up middleware (CORS, JSON parsing)
 * 3. Registers API routes
 * 4. Starts the server
 * 
 * AWT Concept: This is the application entry point that orchestrates everything.
 */

const app = express();

// Middleware
app.use(cors()); // Enable CORS for frontend to communicate
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Connect to Database
connectDB();

// Routes
app.use('/api/donors', donorRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({
    message: '🩸 Online Blood Bank API is running',
    version: '1.0.0',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: err.message,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
