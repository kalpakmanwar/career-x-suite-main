/**
 * Jobs Routes
 * Handles job postings and applications
 */

const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
  applyForJob,
  getJobApplications,
  getMyApplications
} = require('../controllers/jobController');

// @route   GET /api/jobs/my-applications
// @desc    Get user's applications
// @access  Private (Student)
router.get('/my-applications', protect, getMyApplications);

// @route   GET /api/jobs
// @desc    Get all active jobs (with filtering)
// @access  Public
router.get('/', getAllJobs);

// @route   POST /api/jobs
// @desc    Create a new job posting
// @access  Private (Company only)
router.post('/', protect, authorize('company', 'admin'), createJob);

// @route   GET /api/jobs/:id
// @desc    Get single job by ID
// @access  Public
router.get('/:id', getJobById);

// @route   PUT /api/jobs/:id
// @desc    Update job
// @access  Private (Company owner only)
router.put('/:id', protect, authorize('company', 'admin'), updateJob);

// @route   DELETE /api/jobs/:id
// @desc    Delete job
// @access  Private (Company owner only)
router.delete('/:id', protect, authorize('company', 'admin'), deleteJob);

// @route   POST /api/jobs/:id/apply
// @desc    Apply for a job
// @access  Private (Student only)
router.post('/:id/apply', protect, authorize('student'), applyForJob);

// @route   GET /api/jobs/:id/applications
// @desc    Get applications for a job
// @access  Private (Company owner only)
router.get('/:id/applications', protect, authorize('company', 'admin'), getJobApplications);

module.exports = router;

