/**
 * Home Page
 * 
 * Landing page that introduces the blood bank application
 * and guides users to register as donors or search for donors.
 */

const Home = ({ setCurrentPage }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-red-700 mb-4">
            🩸 Online Blood Bank
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Connect Blood Donors and Receivers in Times of Medical Emergency
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Feature 1: Register */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">👨‍⚕️</div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Register as Donor
            </h2>
            <p className="text-gray-700 mb-6">
              Sign up as a blood donor and help save lives. Share your blood group,
              location, and availability with the community.
            </p>
            <button
              onClick={() => setCurrentPage('register')}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors"
            >
              Register Now →
            </button>
          </div>

          {/* Feature 2: Search */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Find Blood Donors
            </h2>
            <p className="text-gray-700 mb-6">
              Need blood? Search for available donors in your area based on blood
              group and location. Get instant contact details.
            </p>
            <button
              onClick={() => setCurrentPage('search')}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors"
            >
              Search Donors →
            </button>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="bg-white rounded-lg shadow-lg p-12 mb-12">
          <h3 className="text-2xl font-bold text-red-600 mb-8 text-center">
            Why Donate Blood?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">1 Unit</div>
              <p className="text-gray-700">Can save up to 3 lives</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">42 Days</div>
              <p className="text-gray-700">Minimum gap between donations</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">Every 2 Sec</div>
              <p className="text-gray-700">Someone needs blood</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-red-600 text-white rounded-lg shadow-lg p-12">
          <h3 className="text-2xl font-bold mb-8 text-center">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">1️⃣</div>
              <h4 className="font-bold mb-2">Register</h4>
              <p>Donors fill in their details and blood group</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">2️⃣</div>
              <h4 className="font-bold mb-2">Search</h4>
              <p>Receivers find donors by blood group & location</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">3️⃣</div>
              <h4 className="font-bold mb-2">Contact</h4>
              <p>Get in touch via phone and save a life</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
