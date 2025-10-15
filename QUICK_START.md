# 🚀 Quick Start Guide

## Prerequisites
- Node.js (v16 or higher)
- MongoDB (see setup options below)

## Option 1: MongoDB Local Installation

### Windows:
1. Download from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. Start MongoDB: `net start MongoDB`

### macOS:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

### Linux:
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

## Option 2: MongoDB with Docker (Easiest)
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Option 3: MongoDB Atlas (Cloud - Free)
1. Go to https://www.mongodb.com/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env` file with your connection string

## 🚀 Setup Steps

### 1. Backend Setup
```bash
cd backend
npm install
npm run setup-db  # Creates default admin user
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 🔑 Default Login Credentials
- **Username**: admin
- **Password**: admin123

## 🧪 Test the Setup

1. **Health Check**: http://localhost:5000/api/health
2. **Frontend**: http://localhost:3000
3. **Login**: Use admin/admin123

## 🐛 Troubleshooting

### MongoDB Connection Issues:
```bash
# Check if MongoDB is running
mongo --eval "db.adminCommand('ismaster')"

# Or check Docker container
docker ps | grep mongo
```

### Port Already in Use:
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 3000
npx kill-port 3000
```

### Permission Issues:
```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
```

## 📝 Environment Variables

Create `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/streaming-platform
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000
```

Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## ✅ Success Indicators

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
📊 Health check: http://localhost:5000/api/health
```

## 🆘 Need Help?

1. Check MongoDB is running
2. Check ports 3000 and 5000 are free
3. Verify Node.js version: `node --version`
4. Check logs for specific error messages
