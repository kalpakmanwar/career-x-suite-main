/**
 * User Routes
 * Handles user profile operations
 */

const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, deleteAccount } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// @route   GET /api/user
// @desc    Get user profile
// @access  Private
router.get('/', protect, getProfile);

// @route   PUT /api/user
// @desc    Update user profile
// @access  Private
router.put('/', protect, updateProfile);

// @route   DELETE /api/user
// @desc    Delete user account
// @access  Private
router.delete('/', protect, deleteAccount);

module.exports = router;
