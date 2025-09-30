// backend/routes/user.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Import the middleware
const User = require('../models/User'); // Import the User model

// @route    GET api/user
// @desc     Get logged-in user's data
// @access   Private
router.get('/', auth, async (req, res) => {
  try {
    // Find the user by their ID from the authenticated token
    const user = await User.findById(req.user.id).select('-password'); // -password removes the password from the result
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;