/**
 * Authentication Middleware
 * Verifies JWT token and attaches user info to request
 * Provides role-based authorization
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// @desc    Protect routes - verify JWT token
exports.protect = async (req, res, next) => {
  let token;

  // Check for token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.header('x-auth-token')) {
    // Also support x-auth-token header for backward compatibility
    token = req.header('x-auth-token');
  }

  // Check if token exists
  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this route - No token provided'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');

    // Attach user info to request
    req.user = decoded.user;

    // Optionally fetch full user data (uncomment if needed)
    // const user = await User.findById(decoded.user.id).select('-password');
    // if (!user) {
    //   return res.status(401).json({ success: false, error: 'User not found' });
    // }
    // req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized - Invalid token'
    });
  }
};

// @desc    Authorize specific roles
// @usage   router.get('/admin', protect, authorize('admin'), handler)
exports.authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      // Fetch user with role if not already attached
      if (!req.user.role) {
        const user = await User.findById(req.user.id).select('role');
        if (!user) {
          return res.status(404).json({
            success: false,
            error: 'User not found'
          });
        }
        req.user.role = user.role;
      }

      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          error: `User role '${req.user.role}' is not authorized to access this route`
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Authorization check failed'
      });
    }
  };
};

// Backward compatibility - export default function as module.exports
module.exports = exports.protect;
module.exports.protect = exports.protect;
module.exports.authorize = exports.authorize;
