const Student = require('../models/Student');
const Company = require('../models/Company');
const JobPosting = require('../models/JobPosting');
const Round = require('../models/Round');

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .select('-password')
      .populate('placementsApplied', 'title companyId')
      .populate('placementsSelected', 'title companyId');

    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get all companies
const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find()
      .select('-password')
      .populate('jobsPosted');

    res.json(companies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Remove student
const removeStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      // Remove student from all applied jobs
      await JobPosting.updateMany(
        { _id: { $in: student.placementsApplied } },
        { $pull: { appliedStudents: student._id } }
      );

      // Remove all rounds associated with the student
      await Round.deleteMany({ studentId: student._id });

      await Student.deleteOne({ _id: student._id });
      res.json({ message: 'Student removed successfully' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Remove company
const removeCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (company) {
      // Remove all jobs posted by the company
      await JobPosting.deleteMany({ companyId: company._id });

      // Remove all rounds associated with the company
      await Round.deleteMany({ companyId: company._id });

      // Remove company from students' applied and selected placements
      await Student.updateMany(
        { placementsApplied: { $in: company.jobsPosted } },
        { $pull: { placementsApplied: { $in: company.jobsPosted } } }
      );

      await Student.updateMany(
        { placementsSelected: { $in: company.jobsPosted } },
        { $pull: { placementsSelected: { $in: company.jobsPosted } } }
      );

      await Company.deleteOne({ _id: company._id });
      res.json({ message: 'Company removed successfully' });
    } else {
      res.status(404).json({ message: 'Company not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Generate placement statistics report
const getPlacementReports = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const placedStudents = await Student.countDocuments({ status: 'Placed' });
    const inProgressStudents = await Student.countDocuments({ status: 'In Progress' });
    const notPlacedStudents = await Student.countDocuments({ status: 'Not Placed' });

    // Branch-wise statistics
    const branchStats = await Student.aggregate([
      {
        $group: {
          _id: '$branch',
          total: { $sum: 1 },
          placed: {
            $sum: { $cond: [{ $eq: ['$status', 'Placed'] }, 1, 0] }
          },
          inProgress: {
            $sum: { $cond: [{ $eq: ['$status', 'In Progress'] }, 1, 0] }
          }
        }
      }
    ]);

    // Company-wise statistics
    const companyStats = await Company.aggregate([
      {
        $lookup: {
          from: 'jobpostings',
          localField: 'jobsPosted',
          foreignField: '_id',
          as: 'jobs'
        }
      },
      {
        $lookup: {
          from: 'rounds',
          localField: 'jobs._id',
          foreignField: 'jobId',
          as: 'rounds'
        }
      },
      {
        $project: {
          name: 1,
          totalJobs: { $size: '$jobs' },
          totalRounds: { $size: '$rounds' },
          selectedStudents: {
            $size: {
              $filter: {
                input: '$rounds',
                as: 'round',
                cond: { $eq: ['$$round.status', 'Selected'] }
              }
            }
          }
        }
      }
    ]);

    res.json({
      overall: {
        totalStudents,
        placedStudents,
        inProgressStudents,
        notPlacedStudents,
        placementPercentage: ((placedStudents / totalStudents) * 100).toFixed(2)
      },
      branchStats,
      companyStats
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getAllStudents,
  getAllCompanies,
  removeStudent,
  removeCompany,
  getPlacementReports,
};