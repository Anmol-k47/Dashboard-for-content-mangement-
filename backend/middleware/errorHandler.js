const HttpError = require("../models/http-error");

const errorHandler = (error, req, res, next) => {
    // Log error for debugging
    console.error('Error:', error);

    // Mongoose validation error
    if (error.name === 'ValidationError') {
        const errors = Object.values(error.errors).map(err => err.message);
        return res.status(400).json({
            message: 'Validation Error',
            errors: errors
        });
    }

    // Mongoose duplicate key error
    if (error.code === 11000) {
        const field = Object.keys(error.keyValue)[0];
        return res.status(409).json({
            message: `${field} already exists`,
            field: field
        });
    }

    // Mongoose cast error
    if (error.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid ID format'
        });
    }

    // JWT errors
    if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
            message: 'Invalid token'
        });
    }

    if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
            message: 'Token expired'
        });
    }

    // Custom HTTP errors
    if (error instanceof HttpError) {
        return res.status(error.code).json({
            message: error.message
        });
    }

    // Default server error
    res.status(error.status || 500).json({
        message: error.message || 'Internal Server Error',
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
};

module.exports = errorHandler;
