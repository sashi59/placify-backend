const express = require('express');
const {
  postJob,
  getCompanyJobs,
  getJobApplicants,
  createRound,
  updateRoundResult,
} = require('../controllers/companyController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('company'));

router.post('/jobs', postJob);
router.get('/jobs', getCompanyJobs);
router.get('/jobs/:id/applicants', getJobApplicants);
router.post('/jobs/:id/rounds', createRound);
router.put('/rounds/:roundId', updateRoundResult);

module.exports = router;