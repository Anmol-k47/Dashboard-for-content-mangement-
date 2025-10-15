const express =require('express');
const {check}=require('express-validator');
const login=require('../controllers/login-User');   

const router=express.Router();

router.post('/',[
    check('userName')
        .notEmpty()
        .withMessage('Username is required')
        .isLength({ min: 3, max: 50 })
        .withMessage('Username must be between 3 and 50 characters'),
    check('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
],
login.loginUser);



module.exports=router;