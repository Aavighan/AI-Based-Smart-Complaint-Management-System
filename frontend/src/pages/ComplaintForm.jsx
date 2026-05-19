import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Sparkles } from 'lucide-react';

const ComplaintForm = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: user?.username || '',
    email: user?.email || '',
    title: '',
    description: '',
    category: '',
    location: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Electricity', 'Water', 'Garbage/Sanitation', 'Roads', 'Public Transport', 'Other'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // 1. First, call AI to analyze complaint
      const aiResponse = await axios.post('http://localhost:5000/api/ai/analyze', {
        title: formData.title,
        description: formData.description,
        category: formData.category
      });
      
      const aiData = aiResponse.data;

      // 2. Submit complaint with AI data
      const finalData = {
        ...formData,
        priority: aiData.priority,
        department: aiData.department,
        summary: aiData.summary,
        autoResponse: aiData.autoResponse
      };

      const res = await axios.post('http://localhost:5000/api/complaints', finalData);
      
      // Redirect to newly created complaint
      navigate(`/complaints/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting complaint');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-indigo-600 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center">
          <Sparkles className="w-6 h-6 mr-2" />
          AI-Powered Complaint Registration
        </h2>
        <p className="opacity-90 mt-1">Our smart AI will analyze your issue to assign priority and department instantly.</p>
      </div>
      
      <div className="p-6">
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-md mb-4">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                type="text" required name="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.name} onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" required name="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.email} onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Complaint Title</label>
            <input 
              type="text" required name="title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={formData.title} onChange={handleChange} placeholder="Brief title of the issue"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select 
                required name="category"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.category} onChange={handleChange}
              >
                <option value="">Select Category</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input 
                type="text" required name="location"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.location} onChange={handleChange} placeholder="e.g., Downtown, Sector 1"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
            <textarea 
              required name="description" rows="5" minLength={10}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              value={formData.description} onChange={handleChange} placeholder="Describe the issue in detail..."
            ></textarea>
          </div>

          <button 
            type="submit" disabled={loading}
            className={`w-full text-white font-semibold py-3 rounded-lg flex justify-center items-center transition-colors ${loading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {loading ? (
              <><span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></span> Analyzing & Submitting...</>
            ) : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;
