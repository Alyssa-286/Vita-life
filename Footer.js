import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="container mx-auto px-6 py-8 text-center">
        <p>&copy; {currentYear} Blood-Donation Foundation. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
