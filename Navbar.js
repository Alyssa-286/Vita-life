import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-red-600 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold">🩸 Blood-Donation</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="py-2 px-4 rounded hover:bg-red-700">Home</Link>
            <Link to="/search-donor" className="py-2 px-4 rounded hover:bg-red-700">Find Donor</Link>
            <Link to="/register-donor" className="py-2 px-4 rounded hover:bg-red-700">Register</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
