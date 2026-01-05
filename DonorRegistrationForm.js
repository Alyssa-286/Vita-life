import React, { useState } from "react";
import { registerDonor } from "../api/donorApi";

const DonorRegistrationForm = () => {
  const [form, setForm] = useState({ name: '', age: '', phone: '', bloodGroup: '', city: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerDonor({ ...form, isAvailable: true });
      setStatus('success');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      <h2 className="text-2xl font-bold mb-4">Register as Donor</h2>
      {status === 'success' && <div className="bg-green-100 p-3 rounded mb-4">Registered successfully</div>}
      {status === 'error' && <div className="bg-red-100 p-3 rounded mb-4">Registration failed</div>}
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input name="name" placeholder="Full name" onChange={handleChange} className="w-full p-2 border" />
        <input name="age" placeholder="Age" onChange={handleChange} className="w-full p-2 border" />
        <input name="phone" placeholder="Phone" onChange={handleChange} className="w-full p-2 border" />
        <input name="city" placeholder="City" onChange={handleChange} className="w-full p-2 border" />
        <select name="bloodGroup" onChange={handleChange} className="w-full p-2 border">
          <option value="">Select Blood Group</option>
          <option>O+</option>
          <option>O-</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
        </select>
        <button className="bg-red-600 text-white px-4 py-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default DonorRegistrationForm;
