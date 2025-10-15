# 🔧 Troubleshooting Guide

## 🚨 Blank White Page Issues

### 1. Check Browser Console
Open browser developer tools (F12) and check for JavaScript errors:
- **Console Tab**: Look for red error messages
- **Network Tab**: Check if files are loading properly
- **Sources Tab**: Verify all files are loaded

### 2. Common Issues & Solutions

#### **Issue: JavaScript Errors**
```bash
# Check if all dependencies are installed
cd frontend
npm install

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### **Issue: Environment Variables**
Create `frontend/.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

#### **Issue: Backend Not Running**
```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Start backend
cd backend
npm start
```

### 3. Step-by-Step Debug Process

#### **Step 1: Check Backend**
```bash
cd backend
npm start
```
You should see:
```
✅ Successfully connected to MongoDB Atlas
🚀 Server running on port 5000
```

#### **Step 2: Check Frontend**
```bash
cd frontend
npm start
```
You should see:
```
webpack compiled successfully
Local: http://localhost:3000
```

#### **Step 3: Check Browser**
1. Open http://localhost:3000
2. Press F12 to open developer tools
3. Look for the debug button in top-right corner
4. Click "Show Debug" to see environment info

### 4. Quick Fixes

#### **Fix 1: Clear All Caches**
```bash
# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start

# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm start
```

#### **Fix 2: Check Environment Files**
```bash
# Backend .env
cd backend
cp env.example .env
# Edit .env with your MongoDB Atlas connection

# Frontend .env
cd frontend
cp env.example .env
# Edit .env if needed
```

#### **Fix 3: Port Conflicts**
```bash
# Kill processes on ports 3000 and 5000
npx kill-port 3000
npx kill-port 5000

# Then restart
npm run dev
```

### 5. Debug Information

When you open http://localhost:3000, you should see:
- A debug button in the top-right corner (development only)
- Click it to see environment information
- Check if API URL is set correctly

### 6. Expected Behavior

#### **When Backend is Running:**
- Terminal shows: "Server running on port 5000"
- Health check: http://localhost:5000/api/health returns JSON

#### **When Frontend is Running:**
- Terminal shows: "webpack compiled successfully"
- Browser shows: Login form or dashboard (not blank page)

### 7. Still Having Issues?

#### **Check These Files:**
1. `frontend/src/index.js` - Should have ErrorBoundary
2. `frontend/src/App.js` - Should have DebugInfo component
3. `frontend/public/index.html` - Should have `<div id="root"></div>`
4. `backend/.env` - Should have your MongoDB Atlas connection

#### **Common Error Messages:**
- **"Module not found"**: Run `npm install`
- **"Cannot read property"**: Check component imports
- **"Network Error"**: Check if backend is running
- **"CORS Error"**: Check ALLOWED_ORIGINS in backend .env

### 8. Emergency Reset
```bash
# Complete reset
rm -rf node_modules package-lock.json
npm install
npm start
```

## 🆘 Need More Help?

1. **Check Console Errors**: F12 → Console tab
2. **Check Network**: F12 → Network tab
3. **Check Debug Info**: Click debug button on page
4. **Verify Backend**: http://localhost:5000/api/health
5. **Check Environment**: Make sure .env files exist
