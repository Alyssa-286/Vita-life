import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="min-h-screen flex items-center justify-center text-white relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4 text-white">
                Save Lives with Blood
              </h1>
              <p className="text-xl text-white max-w-md">
                Every donation can save up to 3 lives. Join our mission to ensure blood sufficiency across the nation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register-donor" className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg">Become a Donor</Link>
              <Link to="/search-donor" className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg">Find Blood</Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">Blood Urgency</h3>
                    <p className="text-white text-sm">India requires 15 million units annually. We collect 13 million. Help bridge the gap!</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">Safe & Easy</h3>
                    <p className="text-white text-sm">Professional medical staff ensures safe donation process. Takes just 10-15 minutes.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2 text-white">Make Impact</h3>
                    <p className="text-white text-sm">One donation can save up to 3 lives. Join our community of heroes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
