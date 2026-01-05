import React, { useState } from 'react';
import { searchDonors } from '../api/donorApi';

const DonorSearchPage = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await searchDonors(bloodGroup, city);
    setResults(res.data || res);
  };

  return (
    <div className="max-w-3xl mx-auto py-12">
      <h2 className="text-2xl font-bold mb-4">Find Donors</h2>
      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value)} className="p-2 border">
          <option value="">Any</option>
          <option>O+</option>
          <option>O-</option>
          <option>A+</option>
        </select>
        <input placeholder="City" value={city} onChange={e => setCity(e.target.value)} className="p-2 border flex-1" />
        <button className="bg-red-600 text-white px-4 py-2 rounded">Search</button>
      </form>
      <div className="space-y-4">
        {results.map((d) => (
          <div key={d.id} className="p-4 border rounded bg-white">
            <div className="font-bold">{d.name} - {d.bloodGroup}</div>
            <div className="text-sm text-gray-600">{d.city} • {d.phone}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonorSearchPage;
