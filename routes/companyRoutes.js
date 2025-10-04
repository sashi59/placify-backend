const express = require('express');
const {
  postJob,
  getCompanyJobs,
  getJobApplicants,
  createRound,
  updateRoundResult,
} = require('../controllers/companyController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const Company = require('../models/Company');

const router = express.Router();

router.use(protect);
router.use(authorize('company'));

router.post('/jobs', postJob);
router.get('/jobs', getCompanyJobs);
router.get('/jobs/:id/applicants', getJobApplicants);
router.post('/jobs/:id/rounds', createRound);
// Company profile route
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.put('/rounds/:roundId', updateRoundResult);

module.exports = router;