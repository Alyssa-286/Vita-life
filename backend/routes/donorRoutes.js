const express = require('express');
const router = express.Router();
const {
  addDonor,
  getAllDonors,
  searchDonors,
} = require('../controllers/donorController');

/**
 * Donor Routes
 * 
 * This file maps HTTP methods to controller functions.
 * 
 * Routes:
 * POST   /api/donors             → Add a new donor
 * GET    /api/donors             → Get all donors
 * GET    /api/donors/search      → Search by blood group & city
 * 
 * AWT Concept: This implements the REST API architecture.
 */

// Add a new donor
router.post('/', addDonor);

// Get all donors
router.get('/', getAllDonors);

// Search donors
router.get('/search', searchDonors);

module.exports = router;
