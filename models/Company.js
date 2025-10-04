const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const companySchema = new mongoose.Schema({
  companyId: {
    type: String,
    unique: true,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  contactPerson: {
    type: String,
    required: true,
  },
  industryType: {
    type: String,
    required: true,
  },
  logo: {
    type: String,
    default: '',
  },
  // New fields for company trends and analytics
  description: {
    type: String,
    default: '',
  },
  hiringProcess: {
    type: String,
    default: '',
  },
  focusTopics: [{
    type: String,
  }],
  avgPackage: {
    type: String,
    default: '',
  },
  trendData: {
    type: Number,
    default: 0,
  },
  jobsPosted: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobPosting',
  }],
  placedStudents: [{
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student'
    },
    jobRole: String,
    package: String,
    year: Number
  }]
}, {
  timestamps: true,
});

companySchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

companySchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Company', companySchema);