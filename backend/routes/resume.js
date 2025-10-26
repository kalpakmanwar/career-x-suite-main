/**
 * Resume Routes
 * Handles resume upload and analysis
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/auth');
const { uploadResume, getResumeHistory, getLatestAnalysis } = require('../controllers/resumeController');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Generate unique filename: userId-timestamp-originalname
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, req.user.id + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// File filter - accept only PDF, DOC, DOCX
const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf|doc|docx/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype) || 
                   file.mimetype === 'application/msword' ||
                   file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only PDF, DOC, and DOCX files are allowed!'));
  }
};

// Multer upload configuration
const upload = multer({
  storage: storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 2 * 1024 * 1024 }, // 2MB default
  fileFilter: fileFilter
});

// @route   POST /api/resume/upload
// @desc    Upload and analyze resume
// @access  Private
router.post('/upload', protect, upload.single('resume'), uploadResume);

// @route   GET /api/resume/history
// @desc    Get resume analysis history
// @access  Private
router.get('/history', protect, getResumeHistory);

// @route   GET /api/resume/latest
// @desc    Get latest resume analysis
// @access  Private
router.get('/latest', protect, getLatestAnalysis);

// Legacy route for backward compatibility
router.post('/analyze', protect, upload.single('resumeFile'), uploadResume);

module.exports = router;
