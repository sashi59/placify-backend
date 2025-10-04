const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const studentSchema = new mongoose.Schema({
  studentId: {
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
  phone: {
    type: String,
    required: true,
  },
  branch: {
    type: String,
    required: true,
  },
  cgpa: {
    type: Number,
    required: true,
  },
  skills: [String],
  resume: {
    type: String,
    default: '',
  },
  placementsApplied: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobPosting',
  }],
  placementsSelected: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobPosting',
  }],
  status: {
    type: String,
    enum: ['Placed', 'Not Placed', 'In Progress'],
    default: 'Not Placed',
  },
}, {
  timestamps: true,
});

studentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

studentSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Student', studentSchema);