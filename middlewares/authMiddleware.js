const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Admin = require('../models/Admin');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Check user type and attach appropriate user object
      if (decoded.role === 'student') {
        req.user = await Student.findById(decoded.id).select('-password');
        req.userType = 'student';
      } else if (decoded.role === 'company') {
        req.user = await Company.findById(decoded.id).select('-password');
        req.userType = 'company';
      } else if (decoded.role === 'admin') {
        req.user = await Admin.findById(decoded.id).select('-password');
        req.userType = 'admin';
      }

      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.userType)) {
      return res.status(403).json({
        message: `User role ${req.userType} is not authorized to access this route`
      });
    }
    next();
  };
};

module.exports = { protect, authorize };