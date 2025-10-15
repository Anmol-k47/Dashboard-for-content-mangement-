# 🎬 Professional Streaming Platform

A modern, industry-standard streaming platform built with React and Node.js, featuring MongoDB Atlas integration and professional architecture.

## ✨ Features

- **🔐 Secure Authentication**: bcrypt password hashing with user registration
- **📱 Content Management**: Upload and manage streaming content with multiple quality options
- **🔥 Trending System**: Manage trending content with priority settings
- **🔔 Notifications**: Firebase push notifications (optional)
- **🎨 Modern UI**: Responsive design with Material-UI components
- **🛡️ Security**: Industry-standard security practices and rate limiting
- **☁️ Cloud Database**: MongoDB Atlas integration for scalability
- **🧪 Testing**: Comprehensive test suite with Jest
- **🐳 Docker**: Containerization support for easy deployment

## Tech Stack

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- Firebase Admin SDK for notifications
- bcryptjs for password hashing
- Helmet for security headers
- Morgan for logging

### Frontend
- React 19
- Material-UI components
- Axios for API calls
- Webpack for bundling

## Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB Atlas** account (cloud database)
- **Firebase project** (for notifications) - **Optional**
- **Git** for version control

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Configure your environment variables in `.env`:
```env
# MongoDB Atlas Connection (Required)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/streaming-platform?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000

# Firebase configuration (OPTIONAL - notifications will be disabled if not configured)
# FIREBASE_PROJECT_ID=your-project-id
# FIREBASE_PRIVATE_KEY_ID=your-private-key-id
# FIREBASE_PRIVATE_KEY=your-private-key
# FIREBASE_CLIENT_EMAIL=your-client-email
# FIREBASE_CLIENT_ID=your-client-id
```

5. Start the backend server:
```bash
npm start
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Configure your environment variables in `.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

5. Start the development server:
```bash
npm start
```

## Environment Variables

### Backend (.env)
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `ALLOWED_ORIGINS`: Comma-separated list of allowed CORS origins
- `FIREBASE_*`: Firebase service account configuration

### Frontend (.env)
- `REACT_APP_API_URL`: Backend API URL
- `REACT_APP_ENV`: Environment (development/production)

## Security Features

- Password hashing with bcryptjs
- Input validation with express-validator
- Security headers with Helmet
- CORS configuration
- Environment variable protection
- No hardcoded credentials

## API Endpoints

### Authentication
- `POST /api/` - User login

### Content Management
- `POST /api/stream_source/put_stream` - Upload streaming content
- `GET /api/stream_source/get_stream` - Get streaming content

### Trending
- `GET /api/trending/get_trending` - Get trending content
- `POST /api/trending/put_trending` - Add trending content

### Notifications
- `POST /api/sendNotification` - Send push notification

## Development

### Code Quality
- ESLint configuration
- Prettier formatting
- Consistent naming conventions
- Error handling
- Input validation

### Security Best Practices
- No hardcoded secrets
- Environment variable usage
- Password hashing
- Input sanitization
- CORS configuration

## Firebase Configuration (Optional)

Firebase notifications are currently **disabled by default**. To enable them:

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Generate a service account key:
   - Go to Project Settings > Service Accounts
   - Click "Generate new private key"
   - Download the JSON file
3. Add the Firebase environment variables to your `.env` file:
```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-private-key\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_CLIENT_ID=your-client-id
```
4. Uncomment the Firebase code in `backend/controllers/notification.js`

**Note**: Without Firebase configuration, the notification endpoint will return a simulated response for development purposes.

## Production Deployment

1. Set `NODE_ENV=production`
2. Use production MongoDB instance
3. Configure production CORS origins
4. Set up proper logging
5. Use HTTPS in production
6. Configure rate limiting
7. Set up monitoring
8. Configure Firebase for notifications (optional)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
