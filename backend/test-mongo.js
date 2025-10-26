/**
 * MongoDB Connection Test Script
 * Tests if MongoDB is accessible and connection works
 */

const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/careerx_suite';
    
    console.log('\n🧪 Testing MongoDB Connection...');
    console.log('=' .repeat(50));
    console.log('📍 URI:', mongoURI.replace(/\/\/.*@/, '//***:***@'));
    console.log('');
    
    // Attempt connection with timeout
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ MongoDB Connection Successful!');
    console.log('=' .repeat(50));
    console.log('📊 Database:', conn.connection.name);
    console.log('🏠 Host:', conn.connection.host);
    console.log('🔌 Port:', conn.connection.port);
    console.log('🔗 State:', conn.connection.readyState === 1 ? 'Connected' : 'Unknown');
    console.log('=' .repeat(50));
    console.log('\n✅ Backend is ready to use MongoDB!\n');
    
    await mongoose.connection.close();
    console.log('✅ Test connection closed cleanly\n');
    process.exit(0);
    
  } catch (error) {
    console.log('❌ MongoDB Connection Failed!');
    console.log('=' .repeat(50));
    console.log('📝 Error:', error.message);
    console.log('');
    
    if (error.message.includes('ECONNREFUSED')) {
      console.log('💡 MongoDB is not running or not accessible');
      console.log('');
      console.log('Quick Fixes:');
      console.log('  Windows: net start MongoDB');
      console.log('  macOS:   brew services start mongodb-community');
      console.log('  Linux:   sudo systemctl start mongod');
      console.log('');
      console.log('Or check: backend/MONGODB_SETUP.md for full guide');
    } else if (error.message.includes('timed out')) {
      console.log('💡 Connection timeout - MongoDB might be slow or unreachable');
      console.log('');
      console.log('Checklist:');
      console.log('  1. Is MongoDB installed?');
      console.log('  2. Is MongoDB service running?');
      console.log('  3. Is port 27017 open and not blocked by firewall?');
      console.log('  4. Check MONGO_URI in .env file');
    } else if (error.message.includes('authentication')) {
      console.log('💡 Authentication failed');
      console.log('');
      console.log('Check your MongoDB credentials in .env:');
      console.log('  MONGO_URI should include correct username:password');
    }
    
    console.log('=' .repeat(50));
    console.log('\n📖 See backend/MONGODB_SETUP.md for detailed setup instructions\n');
    process.exit(1);
  }
};

// Run test
console.log('\n🚀 CareerX Backend - MongoDB Connection Test\n');
testConnection();

