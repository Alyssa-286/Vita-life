import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Regular Donor',
      content: 'I have been donating blood regularly for 5 years. The process is safe, quick, and I feel amazing knowing I\'m saving lives.'
    },
    {
      name: 'Priya Sharma',
      role: 'Patient\'s Family',
      content: 'When my mother needed urgent blood transfusion, Blood-Donation connected us with a donor within 2 hours. Absolutely amazing service!'
    },
    {
      name: 'Dr. Amit Patel',
      role: 'Blood Bank Director',
      content: 'Blood-Donation has been instrumental in keeping our blood bank stocks adequate. Their donor network is reliable and professional.'
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <p className="text-gray-700 mb-6">"{t.content}"</p>
              <p className="font-bold text-gray-900">{t.name}</p>
              <p className="text-red-600 text-sm">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
