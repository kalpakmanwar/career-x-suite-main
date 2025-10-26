const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false // Don't return password by default
  },
  role: {
    type: String,
    enum: ['student', 'company', 'admin'],
    default: 'student'
  },
  profile: {
    phone: String,
    location: String,
    linkedin: String,
    github: String,
    website: String,
    bio: String,
    currentRole: String,
    experience: String,
    skills: [String],
    education: [{
      degree: String,
      institution: String,
      year: String,
      gpa: String
    }],
    experience: [{
      title: String,
      company: String,
      duration: String,
      description: String
    }]
  },
  resumeAnalysis: {
    lastAnalyzed: Date,
    score: Number,
    suggestions: [String],
    keywords: [String]
  },
  skillGaps: [{
    skill: String,
    importance: String,
    resources: [String],
    completed: Boolean
  }],
  interviewProgress: {
    totalInterviews: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
    lastInterview: Date,
    strengths: [String],
    improvements: [String]
  },
  jobApplications: [{
    company: String,
    position: String,
    status: String,
    appliedDate: Date,
    notes: String
  }]
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
