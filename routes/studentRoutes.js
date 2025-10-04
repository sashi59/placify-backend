const express = require('express');
const {
  getStudentProfile,
  updateStudentProfile,
  applyForJob,
  getAppliedJobs,
  getPlacementStatus,
} = require('../controllers/studentController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('student'));

router.get('/:id', getStudentProfile);
router.put('/:id', updateStudentProfile);
router.post('/:id/apply/:jobId', applyForJob);
router.get('/:id/applications', getAppliedJobs);
router.get('/:id/status', getPlacementStatus);

module.exports = router;