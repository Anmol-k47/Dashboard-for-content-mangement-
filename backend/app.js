// Professional Streaming Platform Backend
require('dotenv').config();
const express = require('express');
// Import configurations
const createServer = require('./config/server');
const connectDB = require('./config/database');

// Import routes and middleware
const loginUser = require("./routes/login-routes");
const registerUser = require("./routes/register-routes");
const sendNotification = require("./controllers/notification");
const trendingroutes = require("./routes/trending-routes");
const Tvroutes = require("./routes/tv-routes");
const User = require("./models/user");
const HttpError = require("./models/http-error");

// Import middleware
const { generalLimiter, authLimiter, uploadLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

// Create Express app with professional configuration
const app = createServer();

// Rate limiting
app.use(generalLimiter);
// app.post("/api/", (req, res) => {
//   console.log("✅ Backend received POST /api/");
//   res.json({
//     message: "Backend API is working!",
//     timestamp: new Date().toISOString(),
//     method: req.method,
//     body: req.body,
//   });
// });

async function loginMiddleware(req, res, next) {
  const userName = req.headers["x-user"];
  const password = req.headers["x-pass"];

  if (!userName || !password) {
    return next(new HttpError("Missing authentication headers", 400));
  }

  let existingUser;
  try {
    existingUser = await User.findOne({ userName: userName.toLowerCase() });
  } catch (err) {
    console.error("Database error:", err);
    return next(new HttpError("Login failed. Please try again.", 500));
  }

  if (!existingUser) {
    return next(new HttpError("Invalid username or password", 401));
  }

  if (!existingUser.isActive) {
    return next(new HttpError("Account is deactivated", 401));
  }

  try {
    const isPasswordValid = await existingUser.comparePassword(password);
    if (!isPasswordValid) {
      return next(new HttpError("Invalid username or password", 401));
    }
  } catch (err) {
    console.error("Password comparison error:", err);
    return next(new HttpError("Login failed. Please try again.", 500));
  }

  // ✅ Attach user to request for downstream usage
  req.user = existingUser;
  next();
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.use("/api", authLimiter, loginUser);
app.use("/api/register", authLimiter, registerUser);

app.use("/api", loginMiddleware);
app.post("/api/sendNotification", sendNotification);
app.use("/api/stream_source", require("./routes/stream-source-routes"));

app.use("/api/trending", trendingroutes);
app.use("/api/list", require("./routes/list-routes"));
app.use("/api/tv", Tvroutes);

// Error handling middleware
app.use(errorHandler);

// Professional server startup
const startServer = async () => {
  try {
    // Connect to MongoDB Atlas
    await connectDB();
    
    // Start the server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 Database: MongoDB Atlas`);
    });
    
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

// Start the server
startServer();
