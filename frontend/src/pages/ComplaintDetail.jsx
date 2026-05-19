import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, MapPin, Tag, User, Clock, Trash2, Edit } from 'lucide-react';

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/complaints/${id}`);
      setComplaint(res.data);
    } catch (error) {
      console.error('Error fetching complaint:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (status) => {
    try {
      setUpdating(true);
      await axios.put(`http://localhost:5000/api/complaints/${id}`, { status });
      fetchComplaint();
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setUpdating(false);
    }
  };

  const deleteComplaint = async () => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await axios.delete(`http://localhost:5000/api/complaints/${id}`);
        navigate('/complaints');
      } catch (error) {
        console.error('Error deleting complaint:', error);
      }
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority?.toLowerCase()) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) return <div className="text-center py-10">Loading details...</div>;
  if (!complaint) return <div className="text-center py-10 text-red-600">Complaint not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{complaint.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {new Date(complaint.createdAt).toLocaleString()}</span>
            <span className="flex items-center"><User className="w-4 h-4 mr-1"/> {complaint.name} ({complaint.email})</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={deleteComplaint} className="flex items-center text-red-600 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-lg transition-colors">
            <Trash2 className="w-4 h-4 mr-1" /> Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-semibold text-lg border-b pb-2 mb-4">Description</h3>
            <p className="text-gray-700 whitespace-pre-line">{complaint.description}</p>
          </div>
          
          {complaint.summary && (
            <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg text-indigo-900 flex items-center mb-3">
                <Sparkles className="w-5 h-5 mr-2 text-indigo-600" /> AI Insights
              </h3>
              <div className="space-y-4">
                <div>
                  <span className="block text-sm font-medium text-indigo-700">Summary</span>
                  <p className="text-indigo-900 bg-white bg-opacity-60 p-3 rounded-lg mt-1">{complaint.summary}</p>
                </div>
                <div>
                  <span className="block text-sm font-medium text-indigo-700">Auto Response Generated</span>
                  <p className="text-indigo-900 bg-white bg-opacity-60 p-3 rounded-lg mt-1 italic">"{complaint.autoResponse}"</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-semibold text-lg border-b pb-2 mb-4">Details</h3>
            
            <div className="space-y-4">
              <div>
                <span className="block text-sm font-medium text-gray-500 mb-1">Status</span>
                <select 
                  value={complaint.status}
                  onChange={(e) => updateStatus(e.target.value)}
                  disabled={updating}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div>
                <span className="block text-sm font-medium text-gray-500 mb-1">Category</span>
                <div className="flex items-center text-gray-900"><Tag className="w-4 h-4 mr-2 text-gray-400"/> {complaint.category}</div>
              </div>

              <div>
                <span className="block text-sm font-medium text-gray-500 mb-1">Location</span>
                <div className="flex items-center text-gray-900"><MapPin className="w-4 h-4 mr-2 text-gray-400"/> {complaint.location}</div>
              </div>
              
              <div>
                <span className="block text-sm font-medium text-gray-500 mb-1">AI Priority</span>
                <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${getPriorityColor(complaint.priority)}`}>
                  {complaint.priority || 'N/A'}
                </span>
              </div>

              <div>
                <span className="block text-sm font-medium text-gray-500 mb-1">Assigned Department</span>
                <div className="font-medium text-gray-900">{complaint.department || 'Unassigned'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
