const HttpError = require("../models/http-error");
const User = require("../models/user");

const registerUser = async (req, res, next) => {
    const { userName, email, password, role = 'user' } = req.body;

    // Input validation
    if (!userName || !email || !password) {
        const error = new HttpError('Username, email, and password are required', 400);
        return next(error);
    }

    // Check if user already exists
    let existingUser;
    try {
        existingUser = await User.findOne({ 
            $or: [
                { userName: userName.toLowerCase() },
                { email: email.toLowerCase() }
            ]
        });
    } catch (err) {
        console.error('Database error during registration:', err);
        const error = new HttpError('Registration failed, please try again later', 500);
        return next(error);
    }

    if (existingUser) {
        const error = new HttpError('User with this username or email already exists', 409);
        return next(error);
    }

    try {
        const newUser = new User({
            userName: userName.toLowerCase(),
            email: email.toLowerCase(),
            password,
            role
        });

        await newUser.save();

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: newUser._id,
                userName: newUser.userName,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (err) {
        console.error('Error creating user:', err);
        const error = new HttpError('Registration failed, please try again', 500);
        return next(error);
    }
};

exports.registerUser = registerUser;
