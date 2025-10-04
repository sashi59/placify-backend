const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/students', require('./routes/studentRoutes'));
app.use('/companies', require('./routes/companyRoutes'));
app.use('/jobs', require('./routes/jobRoutes'))
app.use('/experiences', require('./routes/experienceRoutes'))

app.use('/admin', require('./routes/adminRoutes'));
app.use('/rounds', require('./routes/roundRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Placify API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});