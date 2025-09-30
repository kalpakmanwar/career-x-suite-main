const express = require('express');
const cors = require('cors');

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
    status: 'success'
  });
});

// Health check
app.get('/', (req, res) => {
  res.send('CareerX Backend API is running...');
});

// Auth endpoints (simplified for now)
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  res.json({ 
    message: 'User registered successfully', 
    user: { name, email },
    token: 'mock-jwt-token'
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  res.json({ 
    message: 'Login successful', 
    user: { email },
    token: 'mock-jwt-token'
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on port ${PORT}`);
  console.log(`📡 Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`🔗 Health check: http://localhost:${PORT}/`);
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

console.log('✅ Server setup complete');
