const express = require('express');
const Experience = require('../models/Experience');
const router = express.Router();

// Create new experience
router.post('/', async (req, res) => {
  try {
    const experience = new Experience(req.body);
    await experience.save();
    await experience.populate('userId', 'name branch');
    await experience.populate('companyId', 'name logo');
    await experience.populate('jobId', 'title');
    res.status(201).json(experience);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get experiences by company
router.get('/company/:companyId', async (req, res) => {
  try {
    const experiences = await Experience.find({ 
      companyId: req.params.companyId,
      status: 'Approved'
    })
      .populate('userId', 'name branch')
      .populate('companyId', 'name logo')
      .populate('jobId', 'title')
      .sort({ createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get experiences by job
router.get('/job/:jobId', async (req, res) => {
  try {
    const experiences = await Experience.find({ 
      jobId: req.params.jobId,
      status: 'Approved'
    })
      .populate('userId', 'name branch')
      .populate('companyId', 'name logo')
      .populate('jobId', 'title')
      .sort({ createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upvote experience
router.post('/:id/upvote', async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    experience.upvotes += 1;
    await experience.save();
    res.json(experience);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Downvote experience
router.post('/:id/downvote', async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }
    experience.downvotes += 1;
    await experience.save();
    res.json(experience);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get experience statistics for a company
router.get('/stats/company/:companyId', async (req, res) => {
  try {
    const experiences = await Experience.find({ 
      companyId: req.params.companyId,
      status: 'Approved'
    });

    const stats = {
      totalExperiences: experiences.length,
      averageRating: experiences.length > 0 
        ? experiences.reduce((sum, exp) => sum + exp.rating, 0) / experiences.length 
        : 0,
      roundDistribution: experiences.reduce((acc, exp) => {
        acc[exp.roundType] = (acc[exp.roundType] || 0) + 1;
        return acc;
      }, {}),
      difficultyDistribution: experiences.reduce((acc, exp) => {
        acc[exp.difficulty] = (acc[exp.difficulty] || 0) + 1;
        return acc;
      }, {})
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;