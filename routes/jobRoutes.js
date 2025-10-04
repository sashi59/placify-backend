const express = require('express')
const router = express.Router()
const JobPosting = require('../models/JobPosting')

// GET /jobs - Get all jobs for students
router.get('/', async (req, res) => {
  try {
    const jobs = await JobPosting.find().populate('companyId', 'name logo industryType')
    res.json(jobs)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server Error' })
  }
})
// Add this route to your backend
router.get('/all', async (req, res) => {
  try {
    const jobs = await JobPosting.find()
      .populate('companyId', 'name logo industryType')
      .populate('appliedStudents', 'name email');
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ message: 'Error fetching jobs' });
  }
});

module.exports = router