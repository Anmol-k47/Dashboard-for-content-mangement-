const express = require('express');
const { check } = require('express-validator');
const register = require('../controllers/register-User');

const router = express.Router();

router.post('/', [
    check('userName')
        .notEmpty()
        .withMessage('Username is required')
        .isLength({ min: 3, max: 50 })
        .withMessage('Username must be between 3 and 50 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers, and underscores'),
    check('email')
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail(),
    check('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
    check('role')
        .optional()
        .isIn(['admin', 'user'])
        .withMessage('Role must be either admin or user')
],
register.registerUser);

module.exports = router;
