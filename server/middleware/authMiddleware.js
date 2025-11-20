import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    const error = new Error('Not authorized');
    error.status = 401;
    return next(error);
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      const error = new Error('User not found');
      error.status = 404;
      throw error;
    }

    next();
  } catch (err) {
    err.status = err.status || 401;
    next(err);
  }
};

