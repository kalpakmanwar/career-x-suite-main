/**
 * Resume Model
 * Stores resume analysis results
 */

const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  fileName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  suggestions: {
    type: String
  },
  keywords: [String],
  uploadDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
ResumeSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Resume', ResumeSchema);