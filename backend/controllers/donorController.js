const Donor = require('../models/Donor');

/**
 * Donor Controller
 * 
 * This contains all the business logic for donor operations.
 * Each function is a handler for an API endpoint.
 * 
 * AWT Concept: This is the application logic layer that processes requests.
 */

/**
 * Add a new donor
 * HTTP Method: POST
 * Endpoint: /api/donors
 */
exports.addDonor = async (req, res) => {
  try {
    const { name, age, bloodGroup, phone, city, lastDonationDate, isAvailable } = req.body;

    // Create a new donor document
    const newDonor = new Donor({
      name,
      age,
      bloodGroup,
      phone,
      city,
      lastDonationDate: lastDonationDate || null,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    // Save to database
    const savedDonor = await newDonor.save();

    res.status(201).json({
      success: true,
      message: 'Donor registered successfully',
      data: savedDonor,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Fetch all donors
 * HTTP Method: GET
 * Endpoint: /api/donors
 */
exports.getAllDonors = async (req, res) => {
  try {
    const donors = await Donor.find();

    res.status(200).json({
      success: true,
      count: donors.length,
      data: donors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * Search donors by blood group and location
 * HTTP Method: GET
 * Endpoint: /api/donors/search?bloodGroup=O+&city=Mumbai
 */
exports.searchDonors = async (req, res) => {
  try {
    const { bloodGroup, city } = req.query;

    // Build filter object
    const filter = {
      isAvailable: true, // Only show available donors
    };

    if (bloodGroup) {
      filter.bloodGroup = bloodGroup;
    }

    if (city) {
      filter.city = new RegExp(city, 'i'); // Case-insensitive search
    }

    const donors = await Donor.find(filter);

    res.status(200).json({
      success: true,
      count: donors.length,
      data: donors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
