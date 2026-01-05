import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DonorRegistration from './pages/DonorRegistration';
import ReceiverSearch from './pages/ReceiverSearch';
import './App.css';

/**
 * Main App Component
 * 
 * This is the root component that:
 * 1. Manages page state (which page to display)
 * 2. Renders the navigation bar
 * 3. Conditionally renders pages based on state
 * 
 * AWT Concept: This demonstrates component-based architecture and state management.
 */

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="App">
      {/* Navigation Bar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Page Content */}
      <main>
        {currentPage === 'home' && <Home setCurrentPage={setCurrentPage} />}
        {currentPage === 'register' && <DonorRegistration />}
        {currentPage === 'search' && <ReceiverSearch />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p>
          &copy; 2025 Online Blood Bank | Made with ❤️ for AWT ABL Project
        </p>
      </footer>
    </div>
  );
}

export default App;
