/**
 * API Service
 * 
 * This file contains all API calls to the backend.
 * It centralizes the communication logic and makes the code more maintainable.
 * 
 * AWT Concept: This is the API client layer that abstracts HTTP calls.
 */

const API_BASE_URL = 'http://localhost:5000/api';

// Add a new donor
export const addDonor = async (donorData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/donors`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(donorData),
    });

    if (!response.ok) {
      throw new Error('Failed to add donor');
    }

    return await response.json();
  } catch (error) {
    console.error('Error adding donor:', error);
    throw error;
  }
};

// Fetch all donors
export const getAllDonors = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/donors`);

    if (!response.ok) {
      throw new Error('Failed to fetch donors');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching donors:', error);
    throw error;
  }
};

// Search donors by blood group and city
export const searchDonors = async (bloodGroup, city) => {
  try {
    const params = new URLSearchParams();
    if (bloodGroup) params.append('bloodGroup', bloodGroup);
    if (city) params.append('city', city);

    const response = await fetch(
      `${API_BASE_URL}/donors/search?${params.toString()}`
    );

    if (!response.ok) {
      throw new Error('Failed to search donors');
    }

    return await response.json();
  } catch (error) {
    console.error('Error searching donors:', error);
    throw error;
  }
};
