const mongoose = require('mongoose');

/**
 * Donor Schema
 * 
 * This defines the structure of a donor document in MongoDB.
 * Each field has:
 * - type: Data type (String, Number, Boolean, etc.)
 * - required: If true, this field must be provided
 * - default: Default value if not provided
 * - enum: Allowed values (for restricted choices)
 * 
 * AWT Concept: This is the data model that enforces constraints at the database level.
 */

const donorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Donor name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [18, 'Donor must be at least 18 years old'],
      max: [65, 'Donor must not exceed 65 years old'],
    },
    bloodGroup: {
      type: String,
      required: [true, 'Blood group is required'],
      enum: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^[0-9]{10}$/, 'Phone number must be 10 digits'],
    },
    city: {
      type: String,
      required: [true, 'City/Location is required'],
      trim: true,
    },
    lastDonationDate: {
      type: Date,
      default: null,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

module.exports = mongoose.model('Donor', donorSchema);
