const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Auth header missing' });
    }

    const token = header.split(' ')[1];

    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    const user = await User.findById(payload.id).select('-password');

    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }
    
    req.user = user;
    next();
  } 
  catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};
