const jwt = require('jsonwebtoken');
const User = require('../models/User');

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

    req.adminId = user._id;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};