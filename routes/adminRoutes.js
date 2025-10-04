const express = require('express');
const {
  getAllStudents,
  getAllCompanies,
  removeStudent,
  removeCompany,
  getPlacementReports,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/students', getAllStudents);
router.get('/companies', getAllCompanies);
router.delete('/students/:id', removeStudent);
router.delete('/companies/:id', removeCompany);
router.get('/reports/placements', getPlacementReports);

module.exports = router;