import React from 'react';

const StatsSection = () => (
  <section className="py-12">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-4xl font-bold">128K+</div>
          <p className="text-gray-600">Units Collected</p>
        </div>
        <div>
          <div className="text-4xl font-bold">385K+</div>
          <p className="text-gray-600">Lives Saved</p>
        </div>
        <div>
          <div className="text-4xl font-bold">1.4K+</div>
          <p className="text-gray-600">Camps Organized</p>
        </div>
      </div>
    </div>
  </section>
);

export default StatsSection;
