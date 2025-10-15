# 🚀 Your MongoDB Atlas Setup

## ✅ Your Connection String
```
mongodb+srv://spectra0039:spectra0039@cluster0.v8a7f.mongodb.net/dashboard_user?retryWrites=true&w=majority&appName=Cluster0
```

## 🔧 Quick Setup Steps

### 1. Create Backend Environment File
```bash
cd backend
cp env.example .env
```

### 2. Your Backend .env File Should Look Like:
```env
# Database Configuration - MongoDB Atlas
MONGODB_URI=mongodb+srv://spectra0039:spectra0039@cluster0.v8a7f.mongodb.net/dashboard_user?retryWrites=true&w=majority&appName=Cluster0

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000

# Firebase Configuration (OPTIONAL)
# FIREBASE_PROJECT_ID=your-project-id
# FIREBASE_PRIVATE_KEY_ID=your-private-key-id
# FIREBASE_PRIVATE_KEY=your-private-key
# FIREBASE_CLIENT_EMAIL=your-client-email
# FIREBASE_CLIENT_ID=your-client-id

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 3. Create Frontend Environment File
```bash
cd frontend
cp env.example .env
```

### 4. Your Frontend .env File Should Look Like:
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Environment
REACT_APP_ENV=development
```

## 🚀 Start Your Application

### Option 1: Quick Start (Recommended)
```bash
# From project root
npm run setup          # Creates .env files
npm run setup-backend  # Installs backend deps and sets up database
npm run setup-frontend # Installs frontend deps
npm run dev           # Starts both backend and frontend
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm install
npm run setup-db  # Creates default admin user
npm start

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

## 🔑 Default Login Credentials
- **Username**: `admin`
- **Password**: `admin123`

## 🌐 Access Your Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## ✅ What Happens When You Start

1. **Backend connects to your MongoDB Atlas cluster**
2. **Creates default admin user** (if not exists)
3. **Starts server on port 5000**
4. **Frontend connects to backend API**
5. **You can login with admin/admin123**

## 🎉 You're All Set!

Your professional streaming platform is now ready with:
- ✅ MongoDB Atlas cloud database
- ✅ Professional authentication system
- ✅ Secure API endpoints
- ✅ Modern React frontend
- ✅ Industry-standard security
