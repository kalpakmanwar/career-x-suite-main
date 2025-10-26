/**
 * Database Configuration Module
 * Handles MongoDB connection using Mongoose
 * Reads connection string from environment variables
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Use environment variable or fallback to local MongoDB
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/careerx_suite';
    
    // Mongoose connection options (Mongoose 6+ has smart defaults)
    const options = {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of 30
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    };

    console.log('🔄 Connecting to MongoDB...');
    console.log(`📍 URI: ${mongoURI.replace(/\/\/.*@/, '//***:***@')}`); // Hide credentials if any
    
    const conn = await mongoose.connect(mongoURI, options);

    console.log(`✅ MongoDB Connected Successfully!`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🏠 Host: ${conn.connection.host}:${conn.connection.port}`);
    console.log(`🔗 Connection State: ${conn.connection.readyState === 1 ? 'Connected' : 'Unknown'}\n`);
    
  } catch (error) {
    console.error(`\n❌ MongoDB Connection Failed!`);
    console.error(`📝 Error: ${error.message}`);
    
    // Provide helpful error messages
    if (error.message.includes('ECONNREFUSED')) {
      console.error('\n💡 Troubleshooting:');
      console.error('   1. Make sure MongoDB is installed and running');
      console.error('   2. Check if mongod service is active:');
      console.error('      • Windows: Check Services or run "mongod" manually');
      console.error('      • Linux/Mac: Run "sudo systemctl status mongod" or "brew services list"');
      console.error('   3. Verify MongoDB is listening on the correct port (default: 27017)');
      console.error('   4. Check your MONGO_URI in .env file\n');
    } else if (error.message.includes('authentication')) {
      console.error('\n💡 Check your MongoDB username and password in MONGO_URI\n');
    }
    
    // Exit process with failure
    process.exit(1);
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('🟢 Mongoose connected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected! Attempting to reconnect...');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB reconnected successfully');
});

mongoose.connection.on('error', (err) => {
  console.error(`❌ MongoDB error: ${err.message}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed through app termination');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error closing MongoDB connection:', err);
    process.exit(1);
  }
});

module.exports = connectDB;

