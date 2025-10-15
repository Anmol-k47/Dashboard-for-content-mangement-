# 🏗️ Professional Project Structure

## 📁 Backend Structure
```
backend/
├── config/                 # Configuration files
│   ├── database.js         # MongoDB Atlas connection
│   └── server.js          # Express server configuration
├── controllers/            # Business logic controllers
│   ├── login-User.js      # Authentication controller
│   ├── register-User.js   # User registration controller
│   ├── notification.js    # Notification controller
│   └── stream_source_controller.js
├── middleware/             # Custom middleware
│   ├── errorHandler.js    # Global error handling
│   └── rateLimiter.js     # Rate limiting configuration
├── models/                # Database models
│   ├── user.js           # User model with bcrypt
│   ├── stream_source_model.js
│   ├── list_model.js
│   └── http-error.js
├── routes/               # API routes
│   ├── login-routes.js
│   ├── register-routes.js
│   ├── stream-source-routes.js
│   ├── trending-routes.js
│   └── tv-routes.js
├── scripts/              # Utility scripts
│   └── setup-database.js # Database initialization
├── tests/                # Test files
│   ├── auth.test.js
│   └── setup.js
├── app.js               # Main application file
├── package.json         # Dependencies and scripts
└── .env.example         # Environment variables template
```

## 📁 Frontend Structure
```
frontend/
├── src/
│   ├── config/          # Configuration files
│   │   └── api.js       # API endpoints and configuration
│   ├── services/        # API services
│   │   └── apiService.js # Professional API service
│   ├── components/      # React components
│   │   ├── Forms/       # Form components
│   │   │   ├── login.jsx
│   │   │   └── register.jsx
│   │   ├── NavBar/      # Navigation components
│   │   ├── Reusable/    # Reusable components
│   │   └── ...
│   ├── pages/           # Page components
│   ├── Utils/           # Utility functions
│   ├── App.js           # Main application
│   └── index.js         # Entry point
├── public/              # Static assets
├── package.json         # Dependencies and scripts
└── .env.example         # Environment variables template
```

## 🔧 Professional Features

### Backend Features
- ✅ **MongoDB Atlas Integration**: Professional cloud database connection
- ✅ **Security**: Helmet, CORS, rate limiting, input validation
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Logging**: Morgan for request logging
- ✅ **Authentication**: bcrypt password hashing
- ✅ **Testing**: Jest test suite
- ✅ **Environment**: Professional environment configuration

### Frontend Features
- ✅ **API Service**: Professional API service with retry logic
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Authentication**: Secure login/register system
- ✅ **Responsive**: Material-UI components
- ✅ **Environment**: Configurable API endpoints

## 🚀 Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
cp env.example .env
# Configure your MongoDB Atlas connection in .env
npm run setup-db  # Creates default admin user
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp env.example .env
# Configure your API URL in .env
npm start
```

## 🔑 Environment Variables

### Backend (.env)
```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000

# Firebase (Optional)
# FIREBASE_PROJECT_ID=your-project-id
# FIREBASE_PRIVATE_KEY_ID=your-private-key-id
# FIREBASE_PRIVATE_KEY=your-private-key
# FIREBASE_CLIENT_EMAIL=your-client-email
# FIREBASE_CLIENT_ID=your-client-id
```

### Frontend (.env)
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

### Frontend Tests
```bash
cd frontend
npm test              # Run all tests
npm run test:coverage # Coverage report
```

## 🐳 Docker Support

### Development with Docker
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 📊 Monitoring

### Health Checks
- **Backend**: `http://localhost:5000/api/health`
- **Frontend**: `http://localhost:3000`

### Logs
- **Backend**: Console logs with Morgan
- **Frontend**: Browser console

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Protection against abuse
- **CORS**: Configurable cross-origin requests
- **Helmet**: Security headers
- **Input Validation**: Express-validator
- **Environment Variables**: No hardcoded secrets

## 🚀 Deployment

### Production Checklist
1. Set `NODE_ENV=production`
2. Configure production MongoDB Atlas
3. Set production CORS origins
4. Configure Firebase (if needed)
5. Set up monitoring
6. Configure HTTPS
7. Set up CI/CD pipeline

## 📈 Performance

- **Database**: MongoDB Atlas with connection pooling
- **Caching**: Redis (optional)
- **CDN**: For static assets
- **Compression**: Gzip compression
- **Rate Limiting**: API protection

## 🔧 Maintenance

### Database Maintenance
- Regular backups
- Index optimization
- Connection monitoring

### Code Maintenance
- Regular dependency updates
- Security patches
- Performance monitoring
- Code quality checks
