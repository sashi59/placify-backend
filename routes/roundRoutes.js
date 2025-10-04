const express = require('express');
const {
  createRound,
  getRoundsByJob,
  getStudentRounds,
  updateRoundStatus,
  getAllRounds,
} = require('../controllers/roundController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', authorize('admin'), createRound);
router.get('/:jobId', getRoundsByJob);
router.get('/student/:studentId', getStudentRounds);
// router.get('/all', getAllRounds);
router.put('/:roundId', authorize('admin', 'company'), updateRoundStatus);

module.exports = router;