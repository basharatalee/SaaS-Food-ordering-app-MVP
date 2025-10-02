const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = (roles = []) => {
  // roles can be a single role or array of roles
  if (typeof roles === 'string') roles = [roles];

  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });

      const token = authHeader.split(' ')[1];
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(payload.id).select('-password');
      if (!user) return res.status(401).json({ message: 'Unauthorized' });

      if (roles.length && !roles.includes(user.role)) return res.status(403).json({ message: 'Forbidden' });

      req.user = user;
      next();
    } catch (err) {
      return res.status(401).json({ message: 'Unauthorized', error: err.message });
    }
  };
};

module.exports = auth;
