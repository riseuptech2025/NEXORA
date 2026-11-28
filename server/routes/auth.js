const express = require('express');
const router = express.Router();
const { signup, login, me, requestOTP, searchUsers, getUserProfile, updateProfile } = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');

router.post('/request-otp', requestOTP);
router.post('/signup', signup);
router.post('/login', login);
router.get('/search', searchUsers);
router.get('/user/:id', getUserProfile); // <-- Add this
router.get('/me', requireAuth, me);
router.put('/update-profile', requireAuth, updateProfile);
module.exports = router;