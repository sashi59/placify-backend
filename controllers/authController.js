const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Admin = require('../models/Admin');
const { sendEmail } = require('../utils/emailService');

// Generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Register Student
const registerStudent = async (req, res) => {
  try {
    const { name, email, password, phone, branch, cgpa, skills } = req.body;

    // Check if student already exists
    const studentExists = await Student.findOne({ email });
    if (studentExists) {
      return res.status(400).json({ message: 'Student already exists' });
    }

    // Generate student ID
    const studentId = 'STU' + Date.now().toString().slice(-6);

    // Create student
    const student = await Student.create({
      studentId,
      name,
      email,
      password,
      phone,
      branch,
      cgpa,
      skills,
    });

    if (student) {
      res.status(201).json({
        _id: student._id,
        studentId: student.studentId,
        name: student.name,
        email: student.email,
        phone: student.phone,
        branch: student.branch,
        cgpa: student.cgpa,
        skills: student.skills,
        token: generateToken(student._id, 'student'),
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Register Company
const registerCompany = async (req, res) => {
  try {
    const { name, email, password, contactPerson, industryType } = req.body;

    // Check if company already exists
    const companyExists = await Company.findOne({ email });
    if (companyExists) {
      return res.status(400).json({ message: 'Company already exists' });
    }

    // Generate company ID
    const companyId = 'COMP' + Date.now().toString().slice(-6);

    // Create company
    const company = await Company.create({
      companyId,
      name,
      email,
      password,
      contactPerson,
      industryType,
    });

    if (company) {
      res.status(201).json({
        _id: company._id,
        companyId: company.companyId,
        name: company.name,
        email: company.email,
        contactPerson: company.contactPerson,
        industryType: company.industryType,
        token: generateToken(company._id, 'company'),
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Register Admin
const registerAdmin = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if admin already exists
    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({ message: 'Admin already exists' });
    }

    // Generate admin ID
    const adminId = 'ADM' + Date.now().toString().slice(-6);

    // Create admin
    const admin = await Admin.create({
      adminId,
      name,
      email,
      password,
      role,
    });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        adminId: admin.adminId,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        token: generateToken(admin._id, 'admin'),
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    let user;
    let userType;

    // Find user based on role
    if (role === 'student') {
      user = await Student.findOne({ email });
      userType = 'student';
    } else if (role === 'company') {
      user = await Company.findOne({ email });
      userType = 'company';
    } else if (role === 'admin') {
      user = await Admin.findOne({ email });
      userType = 'admin';
    } else {
      return res.status(400).json({ message: 'Invalid role' });
    }

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: userType,
        token: generateToken(user._id, userType),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  registerStudent,
  registerCompany,
  registerAdmin,
  login,
};