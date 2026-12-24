const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Checks the Bearer token and attaches the user to req
exports.protect = async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Please log in first' });
  try {
    const { id } = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET || 'development-only-change-me');
    req.user = await User.findById(id).select('-password');
    if (!req.user) return res.status(401).json({ message: 'Account no longer exists' });
    next();
  } catch {
    res.status(401).json({ message: 'Session expired, please log in again' });
  }
};

// Only lets admins through (use after protect)
exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  res.status(403).json({ message: 'Admins only' });
};
