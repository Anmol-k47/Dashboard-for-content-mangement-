const mongoose = require('mongoose');
const User = require('../models/user');

// Simple database setup script
async function setupDatabase() {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/streaming-platform';
    
    console.log('Connecting to MongoDB...');
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB');
    
    // Create a default admin user if none exists
    const adminExists = await User.findOne({ userName: 'admin' });
    if (!adminExists) {
      const adminUser = new User({
        userName: 'admin',
        email: 'admin@example.com',
        password: 'admin123', // This will be hashed automatically
        role: 'admin'
      });
      
      await adminUser.save();
      console.log('✅ Created default admin user (username: admin, password: admin123)');
    } else {
      console.log('ℹ️  Admin user already exists');
    }
    
    console.log('✅ Database setup complete');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  }
}

setupDatabase();
