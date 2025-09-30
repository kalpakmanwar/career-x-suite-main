const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use(cors());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Backend API is working!', 
    timestamp: new Date(),
    status: 'success',
    port: PORT
  });
});

// Health check
app.get('/', (req, res) => {
  res.send('CareerX Backend API is running...');
});

// Auth endpoints
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Register request:', { name, email });
  res.json({ 
    message: 'User registered successfully', 
    user: { name, email },
    token: 'mock-jwt-token-' + Date.now()
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Login request:', { email });
  res.json({ 
    message: 'Login successful', 
    user: { email },
    token: 'mock-jwt-token-' + Date.now()
  });
});

// User endpoints
app.get('/api/user', (req, res) => {
  res.json({
    user: {
      id: 'mock-user-id',
      name: 'Test User',
      email: 'test@example.com'
    }
  });
});

// Resume endpoints
app.post('/api/resume/upload', (req, res) => {
  console.log('Resume upload request received');
  res.json({
    message: 'Resume uploaded successfully',
    analysis: {
      score: 85,
      suggestions: ['Add more keywords', 'Improve formatting']
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend server is running on port ${PORT}`);
  console.log(`📡 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`🔗 Health check: http://localhost:${PORT}/`);
  console.log(`🌐 Server listening on all interfaces`);
});

// Keep server alive
server.on('error', (err) => {
  console.error('Server error:', err);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

// Keep process alive
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

console.log('✅ Server setup complete - keeping alive...');
