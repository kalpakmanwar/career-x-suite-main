/**
 * Job Controller
 * Handles job postings and applications
 */

const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

// @desc    Create a new job posting
// @route   POST /api/jobs
// @access  Private (Company only)
exports.createJob = async (req, res, next) => {
  try {
    const { title, description, location, jobType, salary, requirements, skills } = req.body;

    // Validation
    if (!title || !description || !location) {
      return res.status(400).json({
        success: false,
        error: 'Please provide title, description, and location'
      });
    }

    // Get company name from user
    const user = await User.findById(req.user.id);

    const job = await Job.create({
      title,
      description,
      company: req.user.id,
      companyName: user.name,
      location,
      jobType: jobType || 'Full-time',
      salary,
      requirements,
      skills
    });

    res.status(201).json({
      success: true,
      job
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all active jobs
// @route   GET /api/jobs
// @access  Public
exports.getAllJobs = async (req, res, next) => {
  try {
    const { search, location, jobType, page = 1, limit = 10 } = req.query;

    // Build query
    const query = { status: 'active' };

    if (search) {
      query.$text = { $search: search };
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    // Pagination
    const skip = (page - 1) * limit;

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('company', 'name email');

    const total = await Job.countDocuments(query);

    res.json({
      success: true,
      count: jobs.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      jobs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
exports.getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id).populate('company', 'name email profile');

    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found'
      });
    }

    res.json({
      success: true,
      job
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Company owner only)
exports.updateJob = async (req, res, next) => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found'
      });
    }

    // Check ownership
    if (job.company.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this job'
      });
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      job
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Company owner only)
exports.deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found'
      });
    }

    // Check ownership
    if (job.company.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this job'
      });
    }

    await job.deleteOne();

    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Apply for a job
// @route   POST /api/jobs/:id/apply
// @access  Private (Student only)
exports.applyForJob = async (req, res, next) => {
  try {
    const { resumeUrl, coverLetter } = req.body;

    if (!resumeUrl) {
      return res.status(400).json({
        success: false,
        error: 'Resume URL is required'
      });
    }

    // Check if job exists
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found'
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: req.params.id,
      student: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        error: 'You have already applied for this job'
      });
    }

    // Create application
    const application = await Application.create({
      job: req.params.id,
      student: req.user.id,
      resumeUrl,
      coverLetter
    });

    // Increment applications count
    await Job.findByIdAndUpdate(req.params.id, {
      $inc: { applicationsCount: 1 }
    });

    res.status(201).json({
      success: true,
      application,
      message: 'Application submitted successfully'
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        error: 'You have already applied for this job'
      });
    }
    next(error);
  }
};

// @desc    Get applications for a job
// @route   GET /api/jobs/:id/applications
// @access  Private (Company owner only)
exports.getJobApplications = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: 'Job not found'
      });
    }

    // Check ownership
    if (job.company.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view applications'
      });
    }

    const applications = await Application.find({ job: req.params.id })
      .populate('student', 'name email profile')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's applications
// @route   GET /api/jobs/my-applications
// @access  Private (Student)
exports.getMyApplications = async (req, res, next) => {
  try {
    const applications = await Application.find({ student: req.user.id })
      .populate('job', 'title companyName location status')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
};

