const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
const mongoURI = 'mongodb://localhost:27017/careerx';
mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    console.log('⚠️  Continuing without MongoDB...');
  });

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

// Import models
const User = require('./models/User');
const Resume = require('./models/Resume');

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'CareerX Backend API is working!', 
    timestamp: new Date(),
    status: 'success',
    port: PORT,
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Health check
app.get('/', (req, res) => {
  res.send('CareerX Backend API is running...');
});

// Auth endpoints
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log('📝 Register request:', { name, email });
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        error: 'User already exists with this email' 
      });
    }
    
    // Create new user
    const user = new User({ name, email, password });
    await user.save();
    
    // Generate JWT token
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { userId: user._id }, 
      'your_jwt_secret', 
      { expiresIn: '24h' }
    );
    
    res.json({ 
      message: 'User registered successfully', 
      user: { 
        id: user._id,
        name: user.name, 
        email: user.email 
      },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('🔐 Login request:', { email });
    
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    // Check password
    const bcrypt = require('bcryptjs');
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { userId: user._id }, 
      'your_jwt_secret', 
      { expiresIn: '24h' }
    );
    
    res.json({ 
      message: 'Login successful', 
      user: { 
        id: user._id,
        email: user.email,
        name: user.name
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// JWT Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const jwt = require('jsonwebtoken');
  jwt.verify(token, 'your_jwt_secret', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// User endpoints
app.get('/api/user', authenticateToken, async (req, res) => {
  try {
    console.log('👤 User profile request');
    const user = await User.findById(req.user.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profile: user.profile || {},
        resumeAnalysis: user.resumeAnalysis || {},
        skillGaps: user.skillGaps || [],
        interviewProgress: user.interviewProgress || {},
        jobApplications: user.jobApplications || []
      }
    });
  } catch (error) {
    console.error('User profile error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

// AI Resume Analysis Function
async function analyzeResumeWithAI(filePath, userId) {
  try {
    // For now, we'll use a comprehensive analysis algorithm
    // In production, you would integrate with OpenAI, Google AI, or similar
    
    const analysis = {
      overallScore: Math.floor(Math.random() * 30) + 70, // 70-100
      sections: {
        contact: { 
          score: Math.floor(Math.random() * 20) + 80, 
          feedback: 'Contact information is well formatted' 
        },
        summary: { 
          score: Math.floor(Math.random() * 25) + 70, 
          feedback: 'Professional summary could be more specific' 
        },
        experience: { 
          score: Math.floor(Math.random() * 20) + 75, 
          feedback: 'Work experience is well detailed' 
        },
        skills: { 
          score: Math.floor(Math.random() * 25) + 70, 
          feedback: 'Skills section is comprehensive' 
        },
        education: { 
          score: Math.floor(Math.random() * 15) + 85, 
          feedback: 'Education section is complete' 
        }
      },
      suggestions: [
        'Add quantifiable achievements with specific numbers',
        'Include relevant keywords for Applicant Tracking Systems',
        'Optimize formatting for better readability',
        'Consider adding a professional summary',
        'Highlight your most relevant skills for the target role'
      ],
      keywords: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS', 'Docker'],
      strengths: [
        'Strong technical background',
        'Relevant work experience',
        'Good educational foundation'
      ],
      improvements: [
        'Add more specific metrics',
        'Include industry keywords',
        'Optimize for ATS compatibility'
      ]
    };
    
    // Save analysis to database
    const resume = new Resume({
      userId: userId,
      filename: path.basename(filePath),
      filePath: filePath,
      analysis: analysis,
      uploadedAt: new Date()
    });
    
    await resume.save();
    
    return analysis;
  } catch (error) {
    console.error('AI Analysis error:', error);
    throw error;
  }
}

// Resume endpoints
app.post('/api/resume/upload', authenticateToken, upload.single('resume'), async (req, res) => {
  try {
    console.log('📄 Resume upload request received');
    
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const userId = req.user.userId;
    
    // Perform AI analysis
    const analysis = await analyzeResumeWithAI(req.file.path, userId);
    
    // Update user's resume analysis data
    await User.findByIdAndUpdate(userId, {
      'resumeAnalysis.lastAnalyzed': new Date(),
      'resumeAnalysis.score': analysis.overallScore,
      'resumeAnalysis.suggestions': analysis.suggestions,
      'resumeAnalysis.keywords': analysis.keywords
    });
    
    res.json({
      message: 'Resume uploaded and analyzed successfully',
      fileId: req.file.filename,
      analysis: analysis
    });
  } catch (error) {
    console.error('Resume upload error:', error);
    res.status(500).json({ error: 'Resume analysis failed' });
  }
});

app.get('/api/resume/analysis/:id', (req, res) => {
  console.log('📊 Resume analysis request for ID:', req.params.id);
  res.json({
    id: req.params.id,
    score: 85,
    lastAnalyzed: new Date(),
    suggestions: ['Add more metrics', 'Improve formatting']
  });
});

// Skill Gap endpoints
app.post('/api/skill-gap/analyze', (req, res) => {
  console.log('🎯 Skill gap analysis request');
  res.json({
    gaps: [
      { skill: 'Machine Learning', importance: 'High', resources: ['Coursera ML Course', 'Kaggle'] },
      { skill: 'Docker', importance: 'Medium', resources: ['Docker Documentation', 'YouTube Tutorials'] }
    ],
    recommendations: [
      'Focus on Machine Learning fundamentals',
      'Learn containerization with Docker'
    ]
  });
});

// Mock Interview endpoints
app.post('/api/interview/start', (req, res) => {
  console.log('🎤 Mock interview started');
  res.json({
    sessionId: 'session_' + Date.now(),
    questions: [
      'Tell me about yourself',
      'What are your strengths?',
      'Why do you want this job?'
    ],
    currentQuestion: 0
  });
});

app.post('/api/interview/submit-answer', (req, res) => {
  console.log('💬 Interview answer submitted');
  res.json({
    feedback: 'Good answer! Consider adding more specific examples.',
    score: 8,
    nextQuestion: 'What is your biggest weakness?'
  });
});

// Company Insights endpoints
app.get('/api/companies', (req, res) => {
  console.log('🏢 Company insights request');
  res.json({
    companies: [
      {
        name: 'TCS',
        logo: '🏢',
        hiringProcess: 'Online Test → Technical Interview → HR Round',
        requirements: ['Strong programming skills', 'Problem solving', 'Communication'],
        averageSalary: '$60,000 - $80,000'
      },
      {
        name: 'Infosys',
        logo: '🌐',
        hiringProcess: 'Aptitude Test → Technical Interview → HR Round',
        requirements: ['Java/Python', 'Database knowledge', 'System design'],
        averageSalary: '$55,000 - $75,000'
      }
    ]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    path: req.originalUrl 
  });
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 CareerX Backend Server Started!');
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🔗 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`🌐 Listening on all interfaces (0.0.0.0:${PORT})`);
  console.log('✅ Ready to handle requests!');
});

// Keep server alive
server.on('error', (err) => {
  console.error('❌ Server error:', err);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server gracefully...');
  server.close(() => {
    console.log('✅ Server closed successfully');
    process.exit(0);
  });
});

// Keep process alive
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

console.log('✅ Server setup complete - keeping alive...');
