// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json()); // Allows the server to accept JSON data in the body
app.use(cors()); // Enables cross-origin resource sharing for your frontend

// Connect to MongoDB
const mongoURI = 'mongodb://localhost:27017/careerx'; 
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    // Don't exit the process, continue without MongoDB for now
    console.log('Continuing without MongoDB connection...');
  });



// Simple route to confirm the server is running
app.get('/', (req, res) => {
  res.send('CareerX Backend API is running...');
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!', timestamp: new Date() });
});

// Define API Routes (PASTE THE NEW CODE BLOCK HERE)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user')); // New route
app.use('/api/resume', require('./routes/resume')); // New route for resume analysis


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`Health check: http://localhost:${PORT}/`);
}).on('error', (err) => {
  console.error('Server error:', err);
});

// Keep the server alive
process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  mongoose.connection.close();
  process.exit(0);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  // Don't exit, just log the error
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  // Don't exit, just log the error
});

// Keep server alive with periodic logging
setInterval(() => {
  console.log(`[${new Date().toISOString()}] Server is running on port ${PORT}`);
}, 60000); // Log every minute