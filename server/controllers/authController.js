import jwt from 'jsonwebtoken';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/User.js';

const createToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, location } = req.body;

  // Additional validation
  if (!email || !password || !name) {
    const error = new Error('Name, email, and password are required');
    error.status = 400;
    throw error;
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const error = new Error('Email already registered');
    error.status = 409;
    throw error;
  }

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    location: location?.trim() || ''
  });
  const token = createToken(user._id);

  res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      location: user.location
    },
    token
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const error = new Error('Email and password are required');
    error.status = 400;
    throw error;
  }

  // Use select to include password for comparison
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    // Use same error message to prevent user enumeration
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    // Use same error message to prevent user enumeration
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }

  const token = createToken(user._id);

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      location: user.location
    },
    token
  });
});

