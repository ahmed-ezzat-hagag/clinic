const jwtUtils = require('../utils/jwt');
const User = require('../models/User');

const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: true, message: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = jwtUtils.verifyAccessToken(token);
    const user = await User.findById(payload.sub).select('-password -refreshTokens');
    if (!user) return res.status(401).json({ error: true, message: 'Unauthorized' });
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: true, message: 'Invalid token' });
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ error: true, message: 'Forbidden' });
  }
  next();
};

module.exports = { protect, authorizeRoles };
