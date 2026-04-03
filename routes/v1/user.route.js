const express = require('express');
const { registerUser } = require('../../controllers/user.controller');

const router = express.Router();


{/**
    @endpoint: /v1/user/register
    @description: This is user registration api which will call user.controller to register user in database with proper validation and error handling using Zod.    
*/}
router.post('/v1/user/register', registerUser);

module.exports = router;