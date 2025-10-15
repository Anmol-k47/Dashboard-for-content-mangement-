require('dotenv').config();
const mongoose = require('mongoose');

// Professional database configuration
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error(
        'MONGODB_URI environment variable is not set. Please configure your MongoDB Atlas connection string.'
      );
    }

    console.log('🔗 Connecting to MongoDB Atlas...');

    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Stop trying to server select after 5s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
      retryWrites: true,
      w: 'majority'
    };

    await mongoose.connect(mongoURI, options);

    console.log('✅ Successfully connected to MongoDB Atlas');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🌐 Host: ${mongoose.connection.host}`);

    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB Atlas connection failed:', error.message || error);
    console.log('\n🔧 Troubleshooting steps:');
    console.log('1. Verify your MongoDB Atlas connection string in .env file');
    console.log('2. Check if your IP address is whitelisted in MongoDB Atlas');
    console.log('3. Ensure your database user has proper permissions');
    console.log('4. Verify your cluster is running and accessible');
    console.log('\n📖 For help: https://docs.atlas.mongodb.com/getting-started/');

    // Exit with failure so process managers (nodemon) know it failed
    process.exit(1);
  }
};

// Handle MongoDB connection events
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected');
});

// Graceful shutdown
const closeDatabase = async () => {
  try {
    await mongoose.connection.close(false);
    console.log('MongoDB connection closed gracefully.');
  } catch (err) {
    console.error('Error closing MongoDB connection:', err);
  } finally {
    process.exit(0);
  }
};


process.on('SIGINT', closeDatabase);
process.on('SIGTERM', closeDatabase);

module.exports = connectDB;