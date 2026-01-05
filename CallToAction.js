import React from 'react';

const CallToAction = () => (
  <section className="py-12">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Ready to Help?</h2>
      <p className="mb-6">Register as a donor or search for blood when someone needs it.</p>
      <div className="flex justify-center gap-4">
        <button className="bg-red-600 text-white px-6 py-3 rounded">Register</button>
        <button className="bg-white border border-red-600 text-red-600 px-6 py-3 rounded">Find Donor</button>
      </div>
    </div>
  </section>
);

export default CallToAction;
