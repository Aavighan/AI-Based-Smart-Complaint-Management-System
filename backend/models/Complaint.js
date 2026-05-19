const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email',
    ],
  },
  title: {
    type: String,
    required: [true, 'Complaint title is required'],
  },
  description: {
    type: String,
    required: [true, 'Complaint description is required'],
    minlength: [10, 'Description must be at least 10 characters long'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Resolved'],
    default: 'Pending',
  },
  priority: {
    type: String,
  },
  department: {
    type: String,
  },
  summary: {
    type: String,
  },
  autoResponse: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
