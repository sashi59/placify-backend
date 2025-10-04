const express = require('express');
const {
  registerStudent,
  registerCompany,
  registerAdmin,
  login,
} = require('../controllers/authController');
const { protect, authorize } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/register/student', registerStudent);
router.post('/register/company', registerCompany);
router.post('/register/admin', protect, authorize('admin'), registerAdmin);
router.post('/login', login);

module.exports = router;