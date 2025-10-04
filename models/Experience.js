const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  experienceId: {
    type: String,
    unique: true,
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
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
  roundType: {
    type: String,
    required: true,
    enum: ['Aptitude', 'Technical', 'HR', 'Group Discussion', 'Presentation'],
  },
  questions: [{
    type: String,
    required: true,
  }],
  topics: [{
    type: String,
    required: true,
  }],
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
  feedback: {
    type: String,
    default: '',
  },
  upvotes: {
    type: Number,
    default: 0,
  },
  downvotes: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Approved',
  },
}, {
  timestamps: true,
});

// Generate experience ID before saving
experienceSchema.pre('save', async function (next) {
  if (this.isNew) {
    this.experienceId = 'EXP' + Date.now().toString().slice(-6);
  }
  next();
});

module.exports = mongoose.model('Experience', experienceSchema);