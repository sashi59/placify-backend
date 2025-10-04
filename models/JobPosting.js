const mongoose = require('mongoose');

const jobPostingSchema = new mongoose.Schema({
  jobId: {
    type: String,
    unique: true,
    required: true,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: {
    skills: [String],
    cgpa: {
      type: Number,
      default: 0,
    },
    branch: [String],
  },
  salary: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  deadline: {
    type: Date,
    required: true,
  },
  appliedStudents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('JobPosting', jobPostingSchema);