const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use(cors());

// Simple route to confirm the server is running
app.get('/', (req, res) => {
  res.send('CareerX Backend API is running...');
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`Simple server is running on port ${PORT}`);
  console.log(`Test: http://localhost:${PORT}/api/test`);
});

// Keep alive
setInterval(() => {
  console.log('Server is alive...');
}, 30000);
