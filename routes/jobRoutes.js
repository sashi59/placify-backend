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


// Get all jobs (for students to browse)
router.get('/all', async (req, res) => {
  try {
    const jobs = await JobPosting.find()
      .populate('companyId', 'name logo description avgPackage trendData')
      .populate('appliedStudents', 'name email')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ message: 'Error fetching jobs' });
  }
});

// Get job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await JobPosting.findById(req.params.id)
      .populate('companyId', 'name logo description avgPackage trendData')
      .populate('appliedStudents', 'name email branch cgpa');
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;