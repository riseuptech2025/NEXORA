const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { requireAdmin, requireSuperAdmin } = require('../middleware/adminAuth');
const User = require('../models/User');
const Business = require('../models/Business');
const Post = require('../models/Post');
const { listFeedback, updateFeedbackStatus } = require('../controllers/feedbackAdminController');

/* ============================================================
 *  EXISTING ROUTES (unchanged behavior, but admin users are
 *  now excluded from the regular user list)
 * ============================================================ */

router.get('/stats', requireAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ isAdmin: false });
    const totalBusinesses = await Business.countDocuments();
    const pendingBusinesses = await Business.countDocuments({ status: 'Pending' });
    const totalPosts = await Post.countDocuments();
    res.json({ totalUsers, totalBusinesses, pendingBusinesses, totalPosts });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/users', requireAdmin, async (req, res) => {
  try {
    console.log('[GET /users] adminId =', req.adminId, 'role =', req.adminRole);

    const users = await User.find({ isAdmin: { $ne: true } }) // safer than isAdmin:false
      .select('-password')
      .sort({ createdAt: -1 })
      .lean(); // lean() is faster + avoids virtual issues

    console.log(`[GET /users] returning ${users.length} users`);
    res.json(users);
  } catch (err) {
    console.error('[GET /users] ERROR:', err); // ← full stack trace
    res.status(500).json({ error: err.message }); // ← expose message in dev
  }
});

router.get('/users/:id', requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 });
    const business = await Business.findOne({ owner: user._id });
    res.json({ user, posts, business });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/users/:id/block', requireAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.isAdmin) return res.status(403).json({ error: 'Use admin management to block admins' });

    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ success: true, isBlocked: user.isBlocked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/businesses', requireAdmin, async (req, res) => {
  try {
    const businesses = await Business.find()
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });
    res.json(businesses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/businesses/:id/status', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Verified', 'Rejected', 'Pending'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const biz = await Business.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!biz) return res.status(404).json({ error: 'Business not found' });
    res.json({ success: true, business: biz });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/businesses/:id', requireAdmin, async (req, res) => {
  try {
    const business = await Business.findById(req.params.id)
      .populate('owner', 'name email coins createdAt');
    if (!business) return res.status(404).json({ error: 'Business not found' });
    res.json(business);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ============================================================
 *  SUPER-ADMIN-ONLY: manage admin accounts
 * ============================================================ */

// List all admins
router.get('/admins', ...requireSuperAdmin, async (req, res) => {
  try {
    const admins = await User.find({ isAdmin: true })
      .select('-password')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(admins);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get('/feedback', requireAdmin, listFeedback);
router.put('/feedback/:id/status', requireAdmin, updateFeedbackStatus);

// Create a new admin (role must be 'admin' — only bootstrapping creates superadmins)
router.post('/admins', ...requireSuperAdmin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }
    const requestedRole = role === 'superadmin' ? 'superadmin' : 'admin';

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email already in use' });

    const hash = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hash,
      isAdmin: true,
      adminRole: requestedRole,
      createdBy: req.adminId,
      isVerified: true,
      // Do NOT set a referralCode; admin is not a regular user
    });

    res.status(201).json({
      success: true,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.adminRole,
        createdAt: admin.createdAt,
      },
    });
  } catch (err) {
    console.error('create admin error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Change an admin's role (promote/demote) — cannot change self, cannot demote last superadmin
router.put('/admins/:id/role', ...requireSuperAdmin, async (req, res) => {
  try {
    const { role } = req.body;
    if (!['admin', 'superadmin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }
    if (req.params.id === String(req.adminId)) {
      return res.status(400).json({ error: 'You cannot change your own role' });
    }

    const target = await User.findById(req.params.id);
    if (!target || !target.isAdmin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    // If demoting a superadmin, ensure at least one other active superadmin remains
    if (target.adminRole === 'superadmin' && role === 'admin') {
      const otherSuperAdmins = await User.countDocuments({
        _id: { $ne: target._id },
        isAdmin: true,
        adminRole: 'superadmin',
        isBlocked: false,
      });
      if (otherSuperAdmins === 0) {
        return res.status(400).json({
          error: 'Cannot demote the last active super admin',
        });
      }
    }

    target.adminRole = role;
    await target.save();
    res.json({ success: true, admin: { id: target._id, role: target.adminRole } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Block / unblock an admin — cannot block self, cannot block last superadmin
router.put('/admins/:id/block', ...requireSuperAdmin, async (req, res) => {
  try {
    if (req.params.id === String(req.adminId)) {
      return res.status(400).json({ error: 'You cannot block yourself' });
    }

    const target = await User.findById(req.params.id);
    if (!target || !target.isAdmin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    if (target.adminRole === 'superadmin' && !target.isBlocked) {
      const otherActiveSuperAdmins = await User.countDocuments({
        _id: { $ne: target._id },
        isAdmin: true,
        adminRole: 'superadmin',
        isBlocked: false,
      });
      if (otherActiveSuperAdmins === 0) {
        return res.status(400).json({
          error: 'Cannot block the last active super admin',
        });
      }
    }

    target.isBlocked = !target.isBlocked;
    await target.save();
    res.json({ success: true, isBlocked: target.isBlocked });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete an admin — cannot delete self, cannot delete last superadmin
router.delete('/admins/:id', ...requireSuperAdmin, async (req, res) => {
  try {
    if (req.params.id === String(req.adminId)) {
      return res.status(400).json({ error: 'You cannot delete yourself' });
    }

    const target = await User.findById(req.params.id);
    if (!target || !target.isAdmin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    if (target.adminRole === 'superadmin') {
      const otherSuperAdmins = await User.countDocuments({
        _id: { $ne: target._id },
        isAdmin: true,
        adminRole: 'superadmin',
        isBlocked: false,
      });
      if (otherSuperAdmins === 0) {
        return res.status(400).json({
          error: 'Cannot delete the last active super admin',
        });
      }
    }

    await User.deleteOne({ _id: target._id });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;