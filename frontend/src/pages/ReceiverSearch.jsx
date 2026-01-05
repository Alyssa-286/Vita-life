import { useState } from 'react';
import { searchDonors } from '../api/donorApi';

/**
 * Receiver Search Page
 * 
 * This page allows receivers (people needing blood) to search for available donors
 * by blood group and location.
 * 
 * AWT Concept: This demonstrates real-time search, dynamic filtering, and data display.
 */

const ReceiverSearch = () => {
  // Search criteria state
  const [searchParams, setSearchParams] = useState({
    bloodGroup: '',
    city: '',
  });

  // Results state
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [message, setMessage] = useState('');

  // Blood groups options
  const bloodGroups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  /**
   * Handle search input changes
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams({
      ...searchParams,
      [name]: value,
    });
  };

  /**
   * Handle search submission
   */
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchParams.bloodGroup && !searchParams.city) {
      setMessage('❌ Please enter blood group or city to search');
      return;
    }

    setLoading(true);
    setMessage('');
    setSearched(true);

    try {
      const response = await searchDonors(
        searchParams.bloodGroup,
        searchParams.city
      );

      if (response.success) {
        setDonors(response.data);
        if (response.data.length === 0) {
          setMessage(
            '⚠️ No donors found matching your criteria. Try different search parameters.'
          );
        }
      }
    } catch (error) {
      setMessage('❌ Search failed. Please try again.');
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Clear search and results
   */
  const handleClear = () => {
    setSearchParams({ bloodGroup: '', city: '' });
    setDonors([]);
    setSearched(false);
    setMessage('');
  };

  /**
   * Copy phone number to clipboard
   */
  const copyToClipboard = (phone) => {
    navigator.clipboard.writeText(phone);
    alert('Phone number copied: ' + phone);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-red-600 mb-2 text-center">
            Find a Blood Donor
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Search for available donors in your area
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Blood Group Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Blood Group (Required)
                </label>
                <select
                  name="bloodGroup"
                  value={searchParams.bloodGroup}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>

              {/* City Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  City/Location
                </label>
                <input
                  type="text"
                  name="city"
                  value={searchParams.city}
                  onChange={handleChange}
                  placeholder="Enter city name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 items-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Searching...' : 'Search'}
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex-1 bg-gray-500 text-white py-3 rounded-lg font-bold hover:bg-gray-600 transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          </form>

          {/* Message Display */}
          {message && (
            <div
              className={`mt-6 p-4 rounded-lg text-center font-semibold ${
                message.includes('✅')
                  ? 'bg-green-100 text-green-700'
                  : message.includes('❌')
                  ? 'bg-red-100 text-red-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {message}
            </div>
          )}
        </div>

        {/* Results Section */}
        {searched && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {donors.length > 0
                  ? `Found ${donors.length} Donor${donors.length !== 1 ? 's' : ''}`
                  : 'No Donors Found'}
              </h2>
            </div>

            {/* Donors Grid */}
            {donors.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {donors.map((donor) => (
                  <div
                    key={donor._id}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-red-600"
                  >
                    {/* Donor Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">
                          {donor.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {donor.age} years old
                        </p>
                      </div>
                      <span className="bg-red-600 text-white px-3 py-1 rounded-lg font-bold text-lg">
                        {donor.bloodGroup}
                      </span>
                    </div>

                    {/* Donor Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center">
                        <span className="text-gray-600 font-semibold w-24">
                          📍 Location:
                        </span>
                        <span className="text-gray-800">{donor.city}</span>
                      </div>

                      <div className="flex items-center">
                        <span className="text-gray-600 font-semibold w-24">
                          📱 Phone:
                        </span>
                        <span className="text-gray-800 font-mono">
                          {donor.phone}
                        </span>
                      </div>

                      {donor.lastDonationDate && (
                        <div className="flex items-center">
                          <span className="text-gray-600 font-semibold w-24">
                            🩸 Last Donated:
                          </span>
                          <span className="text-gray-800">
                            {new Date(donor.lastDonationDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center">
                        <span className="text-gray-600 font-semibold w-24">
                          ✅ Status:
                        </span>
                        <span
                          className={`px-3 py-1 rounded-lg font-semibold ${
                            donor.isAvailable
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {donor.isAvailable ? 'Available' : 'Not Available'}
                        </span>
                      </div>
                    </div>

                    {/* Contact Button */}
                    <button
                      onClick={() => copyToClipboard(donor.phone)}
                      className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors"
                    >
                      📞 Copy Phone Number
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        )}

        {/* Empty State */}
        {!searched && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Start Your Search
            </h3>
            <p className="text-gray-600">
              Enter your blood group and location above to find available donors
              in your area.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReceiverSearch;
