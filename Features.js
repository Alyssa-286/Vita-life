import React from 'react';

const Features = () => (
  <section className="py-12">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="font-bold text-lg mb-2">Register as Donor</h3>
          <p>Sign up and share your availability to help patients in need.</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="font-bold text-lg mb-2">Find Donors</h3>
          <p>Search donors by blood group and location instantly.</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="font-bold text-lg mb-2">Community Camps</h3>
          <p>Organize and join blood donation camps near you.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Features;
