const HttpError = require("../models/http-error");
const mongoose=require('mongoose');
const User=require('../models/user');
// const  users=[
//     {
//         userName:"admin",
//         password:"admin123"
//     }
// ]

const loginUser = async (req, res, next) => {
    const { userName, password } = req.body;

    // Input validation
    if (!userName || !password) {
        const error = new HttpError('Username and password are required', 400);
        return next(error);
    }

    let existingUser;
    try {
        existingUser = await User.findOne({ userName: userName.toLowerCase() });
    } catch (err) {
        console.error('Database error during login:', err);
        const error = new HttpError('Login failed, please try again later', 500);
        return next(error);
    }

    if (!existingUser) {
        const error = new HttpError('Invalid credentials', 401);
        return next(error);
    }

    if (!existingUser.isActive) {
        const error = new HttpError('Account is deactivated', 401);
        return next(error);
    }

    try {
        const isPasswordValid = await existingUser.comparePassword(password);
        if (!isPasswordValid) {
            const error = new HttpError('Invalid credentials', 401);
            return next(error);
        }

        // Update last login
        existingUser.lastLogin = new Date();
        await existingUser.save();

        res.status(200).json({
            message: 'Login successful',
            user: {
                id: existingUser._id,
                userName: existingUser.userName,
                email: existingUser.email,
                role: existingUser.role
            }
        });
    } catch (err) {
        console.error('Password comparison error:', err);
        const error = new HttpError('Login failed, please try again', 500);
        return next(error);
    }
}

exports.loginUser = loginUser;