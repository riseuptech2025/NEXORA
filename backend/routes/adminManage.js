const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middleware/adminAuth');
const User = require('../models/User');
const Business = require('../models/Business');
const Post = require('../models/Post');

// Get Dashboard Stats
router.get('/stats', requireAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalBusinesses = await Business.countDocuments();
    const pendingBusinesses = await Business.countDocuments({ status: 'Pending' });
    const totalPosts = await Post.countDocuments();
    
    res.json({ totalUsers, totalBusinesses, pendingBusinesses, totalPosts });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get All Users
router.get('/users', requireAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get Single User Details (with their posts and business)
router.get('/users/:id', requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Fetch user's posts
    const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 });
    
    // Fetch user's business (if any)
    const business = await Business.findOne({ owner: user._id });

    res.json({ user, posts, business });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle User Block/Unblock Status
router.put('/users/:id/block', requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({ success: true, isBlocked: user.isBlocked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Businesses
router.get('/businesses', requireAdmin, async (req, res) => {
  try {
    const businesses = await Business.find().populate('owner', 'name email').sort({ createdAt: -1 });
    res.json(businesses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Approve/Reject Business
router.put('/businesses/:id/status', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body; // 'Verified' or 'Rejected'
    await Business.findByIdAndUpdate(req.params.id, { status });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/businesses/:id', requireAdmin, async (req, res) => {
  try {
    const business = await Business.findById(req.params.id).populate('owner', 'name email coins createdAt');
    if (!business) return res.status(404).json({ error: 'Business not found' });
    res.json(business);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;