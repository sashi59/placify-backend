const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const Student = require('./models/Student');
const Company = require('./models/Company');
const JobPosting = require('./models/JobPosting');
const Admin = require('./models/Admin');
const Round = require('./models/Round');
const Experience = require('./models/Experience');

// Load env variables
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    // Clear existing data
    await Student.deleteMany({});
    await Company.deleteMany({});
    await JobPosting.deleteMany({});
    await Admin.deleteMany({});
    await Round.deleteMany({});

    console.log('Data destroyed...');

    // Create admin
    const admin = await Admin.create({
      adminId: 'ADM001',
      name: 'Placement Coordinator',
      email: 'coordinator@college.edu',
      password: 'admin123',
      role: 'PlacementCoordinator',
    });

    // Create students
    const students = await Student.create([
      {
        studentId: 'STU001',
        name: 'Rahul Sharma',
        email: 'rahul@college.edu',
        password: 'password123',
        phone: '9876543210',
        branch: 'Computer Science',
        cgpa: 8.7,
        skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        resume: 'https://example.com/resumes/rahul.pdf',
        status: 'In Progress',
      },
      {
        studentId: 'STU002',
        name: 'Priya Patel',
        email: 'priya@college.edu',
        password: 'password123',
        phone: '8765432109',
        branch: 'Information Technology',
        cgpa: 9.2,
        skills: ['Python', 'Django', 'Machine Learning', 'SQL'],
        resume: 'https://example.com/resumes/priya.pdf',
        status: 'Not Placed',
      },
      {
        studentId: 'STU003',
        name: 'Amit Kumar',
        email: 'amit@college.edu',
        password: 'password123',
        phone: '7654321098',
        branch: 'Electronics',
        cgpa: 7.8,
        skills: ['C++', 'Embedded Systems', 'IoT', 'Arduino'],
        resume: 'https://example.com/resumes/amit.pdf',
        status: 'Placed',
      },
      {
        studentId: 'STU004',
        name: 'Sneha Gupta',
        email: 'sneha@college.edu',
        password: 'password123',
        phone: '6543210987',
        branch: 'Computer Science',
        cgpa: 8.9,
        skills: ['Java', 'Spring Boot', 'AWS', 'Docker'],
        resume: 'https://example.com/resumes/sneha.pdf',
        status: 'In Progress',
      },
      {
        studentId: 'STU005',
        name: 'Vikram Singh',
        email: 'vikram@college.edu',
        password: 'password123',
        phone: '5432109876',
        branch: 'Mechanical',
        cgpa: 8.1,
        skills: ['AutoCAD', 'SolidWorks', 'MATLAB', 'Thermodynamics'],
        resume: 'https://example.com/resumes/vikram.pdf',
        status: 'Not Placed',
      },
    ]);

    // Create companies
    const companies = await Company.create([
      {
        companyId: 'COMP001',
        name: 'Tech Solutions Inc.',
        email: 'hr@techsolutions.com',
        password: 'company123',
        contactPerson: 'Rajesh Mehta',
        industryType: 'IT Services',
        logo: 'https://example.com/logos/techsolutions.png',
        description: 'Leading provider of innovative technology solutions',
      },
      {
        companyId: 'COMP002',
        name: 'Data Analytics Pro',
        email: 'careers@dataanalytics.com',
        password: 'company123',
        contactPerson: 'Sneha Desai',
        industryType: 'Data Analytics',
        logo: 'https://example.com/logos/dataanalytics.png',
        description: 'Transforming businesses through data-driven insights',
      },
      {
        companyId: 'COMP003',
        name: 'Cloud Innovations',
        email: 'info@cloudinnovations.com',
        password: 'company123',
        contactPerson: 'Arun Joshi',
        industryType: 'Cloud Computing',
        logo: 'https://example.com/logos/cloudinnovations.png',
        description: 'Pioneers in cloud infrastructure and solutions',
      },
    ]);

    // Create job postings
    const jobs = await JobPosting.create([
      {
        jobId: 'JOB001',
        companyId: companies[0]._id,
        title: 'Full Stack Developer',
        description: 'We are looking for a skilled Full Stack Developer to join our team. You will be responsible for developing and maintaining web applications using modern technologies.',
        requirements: {
          skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
          cgpa: 7.5,
          branch: ['Computer Science', 'Information Technology'],
        },
        salary: '12-15 LPA',
        location: 'Bangalore',
        deadline: new Date('2023-12-31'),
      },
      {
        jobId: 'JOB002',
        companyId: companies[0]._id,
        title: 'Frontend Developer',
        description: 'Join our UI/UX team as a Frontend Developer to create amazing user experiences with cutting-edge technologies.',
        requirements: {
          skills: ['HTML', 'CSS', 'JavaScript', 'React'],
          cgpa: 7.0,
          branch: ['Computer Science', 'Information Technology', 'Electronics'],
        },
        salary: '10-12 LPA',
        location: 'Hyderabad',
        deadline: new Date('2023-11-30'),
      },
      {
        jobId: 'JOB003',
        companyId: companies[1]._id,
        title: 'Data Scientist',
        description: 'We are seeking a Data Scientist to analyze large amounts of raw information to find patterns and build data products to extract valuable business insights.',
        requirements: {
          skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
          cgpa: 8.0,
          branch: ['Computer Science', 'Information Technology', 'Mathematics'],
        },
        salary: '15-18 LPA',
        location: 'Mumbai',
        deadline: new Date('2024-01-15'),
      },
      {
        jobId: 'JOB004',
        companyId: companies[2]._id,
        title: 'Cloud Engineer',
        description: 'Looking for a Cloud Engineer to design, develop, and maintain cloud-based systems and ensure efficient and secure cloud operations.',
        requirements: {
          skills: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
          cgpa: 7.8,
          branch: ['Computer Science', 'Information Technology'],
        },
        salary: '14-16 LPA',
        location: 'Remote',
        deadline: new Date('2024-02-28'),
      },
    ]);

    // Update companies with jobs posted
    await Company.findByIdAndUpdate(companies[0]._id, {
      jobsPosted: [jobs[0]._id, jobs[1]._id],
    });
    await Company.findByIdAndUpdate(companies[1]._id, {
      jobsPosted: [jobs[2]._id],
    });
    await Company.findByIdAndUpdate(companies[2]._id, {
      jobsPosted: [jobs[3]._id],
    });

    // Create application relationships
    await Student.findByIdAndUpdate(students[0]._id, {
      placementsApplied: [jobs[0]._id, jobs[2]._id],
    });
    await Student.findByIdAndUpdate(students[1]._id, {
      placementsApplied: [jobs[2]._id, jobs[3]._id],
    });
    await Student.findByIdAndUpdate(students[2]._id, {
      placementsApplied: [jobs[1]._id],
      placementsSelected: [jobs[1]._id],
    });
    await Student.findByIdAndUpdate(students[3]._id, {
      placementsApplied: [jobs[0]._id, jobs[3]._id],
    });
    await Student.findByIdAndUpdate(students[4]._id, {
      placementsApplied: [jobs[1]._id],
    });

    // Update jobs with applied students
    await JobPosting.findByIdAndUpdate(jobs[0]._id, {
      appliedStudents: [students[0]._id, students[3]._id],
    });
    await JobPosting.findByIdAndUpdate(jobs[1]._id, {
      appliedStudents: [students[2]._id, students[4]._id],
    });
    await JobPosting.findByIdAndUpdate(jobs[2]._id, {
      appliedStudents: [students[0]._id, students[1]._id],
    });
    await JobPosting.findByIdAndUpdate(jobs[3]._id, {
      appliedStudents: [students[1]._id, students[3]._id],
    });

    // Create rounds
    const rounds = await Round.create([
      {
        roundId: 'RND001',
        roundName: 'Aptitude',
        description: 'Quantitative and logical reasoning test',
        companyId: companies[0]._id,
        jobId: jobs[0]._id,
        studentId: students[0]._id,
        status: 'Selected',
        date: new Date('2023-10-15'),
        feedback: 'Excellent performance in aptitude test',
      },
      {
        roundId: 'RND002',
        roundName: 'Technical',
        description: 'Coding and technical skills assessment',
        companyId: companies[0]._id,
        jobId: jobs[0]._id,
        studentId: students[0]._id,
        status: 'Pending',
        date: new Date('2023-10-25'),
      },
      {
        roundId: 'RND003',
        roundName: 'HR',
        description: 'Final HR interview',
        companyId: companies[0]._id,
        jobId: jobs[1]._id,
        studentId: students[2]._id,
        status: 'Selected',
        date: new Date('2023-09-20'),
        feedback: 'Impressive communication skills and domain knowledge',
      },
      {
        roundId: 'RND004',
        roundName: 'Technical',
        description: 'Data science problem solving',
        companyId: companies[1]._id,
        jobId: jobs[2]._id,
        studentId: students[1]._id,
        status: 'Rejected',
        date: new Date('2023-11-05'),
        feedback: 'Needs improvement in practical implementation',
      },
      {
        roundId: 'RND005',
        roundName: 'Group Discussion',
        description: 'Team discussion on current topics',
        companyId: companies[2]._id,
        jobId: jobs[3]._id,
        studentId: students[3]._id,
        status: 'Pending',
        date: new Date('2023-11-20'),
      },
    ]);

    // Add experiences to your seedData.js
const experiences = await Experience.create([
  {
    experienceId: 'EXP001',
    userId: students[0]._id,
    companyId: companies[0]._id,
    jobId: jobs[0]._id,
    roundType: 'Technical',
    questions: [
      "Reverse a linked list",
      "Find the longest palindromic substring",
      "Design a URL shortening service"
    ],
    topics: ['Data Structures', 'Algorithms', 'System Design'],
    difficulty: 'Medium',
    rating: 4,
    feedback: 'The interviewers were very helpful. Focus on problem-solving approach.',
    upvotes: 15,
    downvotes: 2,
  },
  {
    experienceId: 'EXP002',
    userId: students[1]._id,
    companyId: companies[0]._id,
    jobId: jobs[0]._id,
    roundType: 'HR',
    questions: [
      "Tell me about yourself",
      "Why do you want to join our company?",
      "What are your strengths and weaknesses?"
    ],
    topics: ['Behavioral', 'Communication', 'Career Goals'],
    difficulty: 'Easy',
    rating: 5,
    feedback: 'Very friendly HR round. They value cultural fit.',
    upvotes: 8,
    downvotes: 1,
  }
]);

    console.log('Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();