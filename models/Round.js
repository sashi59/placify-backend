const mongoose = require('mongoose');

const roundSchema = new mongoose.Schema({
  roundId: {
    type: String,
    unique: true,
    required: true,
  },
  roundName: {
    type: String,
    required: true,
    enum: ['Aptitude', 'Technical', 'HR', 'Group Discussion', 'Presentation'],
  },
  description: {
    type: String,
    default: '',
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobPosting',
    required: true,
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Selected', 'Rejected'],
    default: 'Pending',
  },
  date: {
    type: Date,
    required: true,
  },
  feedback: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Round', roundSchema);