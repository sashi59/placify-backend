const Student = require('../models/Student');
const JobPosting = require('../models/JobPosting');
const Round = require('../models/Round');
const { sendEmail, applicationSubmittedTemplate } = require('../utils/emailService');

// Get student profile
const getStudentProfile = async (req, res) => {
  try {
    console.log("User id :", req.params.id);
    const student = await Student.findById(req.params.id)
      .populate('placementsApplied', 'title companyId')
      .populate('placementsSelected', 'title companyId');

    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Update student profile
const updateStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      student.name = req.body.name || student.name;
      student.phone = req.body.phone || student.phone;
      student.branch = req.body.branch || student.branch;
      student.cgpa = req.body.cgpa || student.cgpa;
      student.skills = req.body.skills || student.skills;
      student.resume = req.body.resume || student.resume;

      const updatedStudent = await student.save();

      res.json({
        _id: updatedStudent._id,
        name: updatedStudent.name,
        email: updatedStudent.email,
        phone: updatedStudent.phone,
        branch: updatedStudent.branch,
        cgpa: updatedStudent.cgpa,
        skills: updatedStudent.skills,
        resume: updatedStudent.resume,
      });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Apply for a job
const applyForJob = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    const job = await JobPosting.findById(req.params.jobId).populate('companyId', 'name');

    if (!student || !job) {
      return res.status(404).json({ message: 'Student or Job not found' });
    }

    // Check if already applied
    if (student.placementsApplied.includes(req.params.jobId)) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    // Check eligibility
    if (student.cgpa < job.requirements.cgpa) {
      return res.status(400).json({ message: 'CGPA requirement not met' });
    }

    if (job.requirements.branch.length > 0 && !job.requirements.branch.includes(student.branch)) {
      return res.status(400).json({ message: 'Branch not eligible for this job' });
    }

    // Add to applied jobs
    student.placementsApplied.push(req.params.jobId);
    await student.save();

    // Add to job's applied students
    job.appliedStudents.push(req.params.id);
    await job.save();

    // Send email notification
    await sendEmail(
      student.email,
      'Job Application Submitted',
      `Your application for ${job.title} at ${job.companyId.name} has been submitted.`,
      applicationSubmittedTemplate(student.name, job.companyId.name, job.title)
    );

    res.json({ message: 'Application submitted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get all applied jobs
const getAppliedJobs = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate({
      path: 'placementsApplied',
      populate: {
        path: 'companyId',
        select: 'name logo'
      }
    });

    if (student) {
      res.json(student.placementsApplied);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get placement status
const getPlacementStatus = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    const rounds = await Round.find({ studentId: req.params.id })
      .populate('companyId', 'name')
      .populate('jobId', 'title');

    if (student) {
      res.json({
        studentStatus: student.status,
        rounds: rounds
      });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getStudentProfile,
  updateStudentProfile,
  applyForJob,
  getAppliedJobs,
  getPlacementStatus,
};