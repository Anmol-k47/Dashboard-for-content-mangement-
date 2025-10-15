#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up environment files...\n');

// Backend .env setup
const backendEnvPath = path.join(__dirname, 'backend', '.env');
const backendEnvExample = path.join(__dirname, 'backend', 'env.example');

if (!fs.existsSync(backendEnvPath) && fs.existsSync(backendEnvExample)) {
  fs.copyFileSync(backendEnvExample, backendEnvPath);
  console.log('✅ Created backend/.env from template');
} else if (fs.existsSync(backendEnvPath)) {
  console.log('ℹ️  backend/.env already exists');
} else {
  console.log('❌ backend/env.example not found');
}

// Frontend .env setup
const frontendEnvPath = path.join(__dirname, 'frontend', '.env');
const frontendEnvExample = path.join(__dirname, 'frontend', 'env.example');

if (!fs.existsSync(frontendEnvPath) && fs.existsSync(frontendEnvExample)) {
  fs.copyFileSync(frontendEnvExample, frontendEnvPath);
  console.log('✅ Created frontend/.env from template');
} else if (fs.existsSync(frontendEnvPath)) {
  console.log('ℹ️  frontend/.env already exists');
} else {
  console.log('❌ frontend/env.example not found');
}

console.log('\n📝 Next steps:');
console.log('1. Edit backend/.env with your MongoDB Atlas connection string');
console.log('2. Edit frontend/.env with your API URL (if different)');
console.log('3. Run: cd backend && npm run setup-db');
console.log('4. Run: cd backend && npm start');
console.log('5. Run: cd frontend && npm start');
console.log('\n🎉 Setup complete!');
