// backend/models/Resume.js
const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
  score: {
    type: Number,
    required: true,
  },
  suggestions: {
    type: String,
  },
});

module.exports = mongoose.model('Resume', ResumeSchema);