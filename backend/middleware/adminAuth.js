const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Any admin (admin OR superadmin)
exports.requireAdmin = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ error: 'No token provided' });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id);

    if (!user || !user.isAdmin) {
      return res.status(403).json({ error: 'Access denied. Admin only.' });
    }
    if (user.isBlocked) {
      return res.status(403).json({ error: 'Account is blocked' });
    }

    req.adminId = user._id;
    req.adminRole = user.adminRole || 'admin';
    req.admin = user;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
    console.error('requireAdmin error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

// Only superadmins
exports.requireSuperAdmin = [
  exports.requireAdmin,
  (req, res, next) => {
    if (req.adminRole !== 'superadmin') {
      return res.status(403).json({ error: 'Super admin access required' });
    }
    next();
  },
];