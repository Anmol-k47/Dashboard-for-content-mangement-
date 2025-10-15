# 🗄️ MongoDB Atlas Setup Guide

## 🔗 Using Your Existing Atlas Connection

### Step 1: Get Your Connection String
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Sign in to your account
3. Select your project
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Select "Node.js" as driver
7. Copy your connection string

### Step 2: Configure Environment Variables
Create `backend/.env` file:
```env
# Your MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/streaming-platform?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000

# Optional: Firebase Configuration
# FIREBASE_PROJECT_ID=your-project-id
# FIREBASE_PRIVATE_KEY_ID=your-private-key-id
# FIREBASE_PRIVATE_KEY=your-private-key
# FIREBASE_CLIENT_EMAIL=your-client-email
# FIREBASE_CLIENT_ID=your-client-id
```

### Step 3: Network Access
1. In Atlas dashboard, go to "Network Access"
2. Add your IP address or use `0.0.0.0/0` for development
3. Click "Add IP Address"

### Step 4: Database User
1. Go to "Database Access"
2. Create a new user or use existing
3. Set appropriate permissions (read/write for your database)

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Edit .env with your Atlas connection string
npm run setup-db  # Creates default admin user
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
cp env.example .env
# Edit .env with your API URL
npm start
```

## 🔧 Troubleshooting

### Connection Issues
1. **Check IP Whitelist**: Ensure your IP is added to Atlas
2. **Verify Credentials**: Check username/password in connection string
3. **Check Database Name**: Ensure database name is correct
4. **Network Issues**: Check firewall settings

### Common Errors
- **ECONNREFUSED**: IP not whitelisted
- **Authentication failed**: Wrong credentials
- **Database not found**: Check database name
- **Timeout**: Network connectivity issues

## 📊 Database Collections

The application will create these collections:
- `users` - User accounts with authentication
- `stream_dbs` - Streaming content data
- `lists` - Content lists and management
- `trendings` - Trending content
- `tvs` - TV show data

## 🔒 Security Best Practices

1. **Use Environment Variables**: Never hardcode connection strings
2. **IP Whitelisting**: Restrict access to known IPs
3. **Database Users**: Create specific users with minimal permissions
4. **Regular Backups**: Enable Atlas backups
5. **Monitoring**: Set up Atlas monitoring and alerts

## 📈 Performance Optimization

1. **Connection Pooling**: Configured in the application
2. **Indexes**: Automatic index creation for performance
3. **Monitoring**: Use Atlas monitoring dashboard
4. **Scaling**: Atlas auto-scaling features

## 🆘 Support

- **Atlas Documentation**: https://docs.atlas.mongodb.com/
- **Mongoose Documentation**: https://mongoosejs.com/docs/
- **Community Support**: MongoDB Community Forums
