const Round = require('../models/Round');
const { sendEmail, roundUpdateTemplate, selectionTemplate } = require('../utils/emailService');

// Create round
const createRound = async (req, res) => {
  try {
    const { roundName, description, companyId, jobId, studentId, date } = req.body;

    // Generate round ID
    const roundId = 'RND' + Date.now().toString().slice(-6);

    const round = await Round.create({
      roundId,
      roundName,
      description,
      companyId,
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

// Get all rounds for a job
const getRoundsByJob = async (req, res) => {
  try {
    const rounds = await Round.find({ jobId: req.params.jobId })
      .populate('companyId', 'name')
      .populate('studentId', 'name email branch')
      .populate('jobId', 'title');

    res.json(rounds);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get student's round history
const getStudentRounds = async (req, res) => {
  try {
    const rounds = await Round.find({ studentId: req.params.studentId })
      .populate('companyId', 'name logo')
      .populate('jobId', 'title salary')
      .sort({ date: -1 });

    res.json(rounds);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};
const getAllRounds = async (req, res) => {
  try {
    console.log("User:", req.user._id);
    const rounds = await Round.find({ studentId: req.user._id})
      .populate('companyId', 'name logo')
      .populate('jobId', 'title salary')
      .sort({ date: -1 });

    res.json(rounds);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Update student status in round
const updateRoundStatus = async (req, res) => {
  try {
    const { status, feedback } = req.body;

    const round = await Round.findById(req.params.roundId)
      .populate('studentId', 'name email')
      .populate('companyId', 'name')
      .populate('jobId', 'title');

    if (!round) {
      return res.status(404).json({ message: 'Round not found' });
    }

    round.status = status;
    round.feedback = feedback || round.feedback;
    const updatedRound = await round.save();

    // Send email notification
    await sendEmail(
      round.studentId.email,
      `Round Update - ${round.roundName}`,
      `Your ${round.roundName} round at ${round.companyId.name} has been updated to: ${status}.`,
      roundUpdateTemplate(round.studentId.name, round.companyId.name, round.roundName, status)
    );

    res.json(updatedRound);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createRound,
  getRoundsByJob,
  getStudentRounds,
  updateRoundStatus,
  getAllRounds
};