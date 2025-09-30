// backend/routes/resume.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');

// Set up multer for file uploads
const upload = multer({ dest: 'uploads/' });

// @route   POST api/resume/analyze
// @desc    Analyze a resume and save results
// @access  Private
router.post('/analyze', auth, upload.single('resumeFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded' });
    }

    // Placeholder for AI analysis
    const mockScore = Math.floor(Math.random() * 100) + 1;
    const mockSuggestions = "This is a mock suggestion. The AI is not yet integrated. Resume Analyzer Coming Soon!";

    // Save the analysis results to the database
    const newResumeAnalysis = new Resume({
      userId: req.user.id,
      score: mockScore,
      suggestions: mockSuggestions,
    });

    await newResumeAnalysis.save();

    // Send a success response with the mock data
    res.json({
      score: mockScore,
      suggestions: mockSuggestions,
      message: 'Resume analyzed successfully.',
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;