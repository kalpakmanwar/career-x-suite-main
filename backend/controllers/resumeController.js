/**
 * Resume Controller
 * Handles resume upload and analysis operations
 */

const Resume = require('../models/Resume');
const User = require('../models/User');
const path = require('path');

// @desc    Upload and analyze resume
// @route   POST /api/resume/upload
// @access  Private
exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    // Construct resume URL (accessible via /uploads/)
    const resumeUrl = `/uploads/${req.file.filename}`;

    // Mock AI analysis (replace with actual AI service later)
    const mockScore = Math.floor(Math.random() * 30) + 70; // 70-100
    const mockSuggestions = [
      'Add more quantifiable achievements',
      'Include relevant keywords for ATS optimization',
      'Expand on technical skills section',
      'Add project descriptions with impact metrics'
    ];

    // Save analysis to database
    const resumeAnalysis = new Resume({
      userId: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      score: mockScore,
      suggestions: mockSuggestions.join('. ')
    });

    await resumeAnalysis.save();

    // Update user's resume analysis
    await User.findByIdAndUpdate(req.user.id, {
      'resumeAnalysis.lastAnalyzed': new Date(),
      'resumeAnalysis.score': mockScore,
      'resumeAnalysis.suggestions': mockSuggestions
    });

    res.json({
      success: true,
      resumeUrl,
      score: mockScore,
      suggestions: mockSuggestions,
      message: 'Resume uploaded and analyzed successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get resume analysis history
// @route   GET /api/resume/history
// @access  Private
exports.getResumeHistory = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      count: resumes.length,
      resumes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest resume analysis
// @route   GET /api/resume/latest
// @access  Private
exports.getLatestAnalysis = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ userId: req.user.id })
      .sort({ createdAt: -1 });

    if (!resume) {
      return res.status(404).json({
        success: false,
        error: 'No resume found'
      });
    }

    res.json({
      success: true,
      resume
    });
  } catch (error) {
    next(error);
  }
};

