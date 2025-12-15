import { useState } from 'react';
import './Navbar.css';

/**
 * Navigation Bar Component
 * 
 * This component provides navigation between different pages of the application.
 * It uses React state to manage which page is currently displayed.
 */

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-red-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => {
              setCurrentPage('home');
              setIsOpen(false);
            }}
          >
            <span className="text-2xl font-bold">🩸 Blood Bank</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <button
              onClick={() => setCurrentPage('home')}
              className={`py-2 px-4 rounded ${
                currentPage === 'home'
                  ? 'bg-red-700 font-bold'
                  : 'hover:bg-red-700'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage('register')}
              className={`py-2 px-4 rounded ${
                currentPage === 'register'
                  ? 'bg-red-700 font-bold'
                  : 'hover:bg-red-700'
              }`}
            >
              Register Donor
            </button>
            <button
              onClick={() => setCurrentPage('search')}
              className={`py-2 px-4 rounded ${
                currentPage === 'search'
                  ? 'bg-red-700 font-bold'
                  : 'hover:bg-red-700'
              }`}
            >
              Find Donor
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white text-2xl"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button
              onClick={() => {
                setCurrentPage('home');
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 px-4 rounded hover:bg-red-700"
            >
              Home
            </button>
            <button
              onClick={() => {
                setCurrentPage('register');
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 px-4 rounded hover:bg-red-700"
            >
              Register Donor
            </button>
            <button
              onClick={() => {
                setCurrentPage('search');
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 px-4 rounded hover:bg-red-700"
            >
              Find Donor
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
