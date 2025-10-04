const Company = require('../models/Company');
const JobPosting = require('../models/JobPosting');
const Round = require('../models/Round');
const Student = require('../models/Student');

// Post a new job
const postJob = async (req, res) => {
  try {
    const company = await Company.findById(req.user._id);

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const { title, description, requirements, salary, location, deadline } = req.body;

    // Generate job ID
    const jobId = 'JOB' + Date.now().toString().slice(-6);

    const job = await JobPosting.create({
      jobId,
      companyId: req.user._id,
      title,
      description,
      requirements,
      salary,
      location,
      deadline,
    });

    // Add to company's jobs posted
    company.jobsPosted.push(job._id);
    await company.save();

    res.status(201).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get all jobs posted by company
const getCompanyJobs = async (req, res) => {
  try {
    const company = await Company.findById(req.user._id).populate('jobsPosted');

    if (company) {
      res.json(company.jobsPosted);
    } else {
      res.status(404).json({ message: 'Company not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// View applicants for a job
const getJobApplicants = async (req, res) => {
  try {
    const job = await JobPosting.findById(req.params.id )
      .populate('appliedStudents', 'name email branch cgpa skills resume');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if the job belongs to the company
    if (job.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(job.appliedStudents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Create a new round for job
const createRound = async (req, res) => {
  try {
    const { roundName, description, studentId, date } = req.body;
    const jobId = req.params.id;

    const job = await JobPosting.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if the job belongs to the company
    if (job.companyId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Check if student has applied for the job
    if (!job.appliedStudents.includes(studentId)) {
      return res.status(400).json({ message: 'Student has not applied for this job' });
    }

    // Generate round ID
    const roundId = 'RND' + Date.now().toString().slice(-6);

    const round = await Round.create({
      roundId,
      roundName,
      description,
      companyId: req.user._id,
      jobId,
      studentId,
      date,
    });

    res.status(201).json(round);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Update round result
const updateRoundResult = async (req, res) => {
  try {
    const { status, feedback } = req.body;

    const round = await Round.findById(req.params.roundId)
      .populate('studentId', 'name email')
      .populate('jobId', 'title')
      .populate('companyId', 'name');

    if (!round) {
      return res.status(404).json({ message: 'Round not found' });
    }

    // Check if the round belongs to the company
    if (round.companyId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    round.status = status;
    round.feedback = feedback || round.feedback;
    const updatedRound = await round.save();

    // If student is selected in final round, update their status
    if (status === 'Selected' && round.roundName === 'HR') {
      const student = await Student.findById(round.studentId);
      student.placementsSelected.push(round.jobId);
      student.status = 'Placed';
      await student.save();

      const job = await JobPosting.findById(round.jobId);
      // Send selection email (implementation would be similar to application email)
    }

    res.json(updatedRound);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  postJob,
  getCompanyJobs,
  getJobApplicants,
  createRound,
  updateRoundResult,
};