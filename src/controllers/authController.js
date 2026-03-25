const User = require('../models/User');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const { validateRegister, validateLogin, validatePasswordUpdate } = require('../utils/validation');

const createSendToken = (user, statusCode, res) => {
  const token = user.getSignedJwtToken();
  
  // Update last login
  user.lastLogin = new Date();
  user.save({ validateBeforeSave: false });
  
  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user
    }
  });
};

exports.register = catchAsync(async (req, res, next) => {
  // Validate input
  const { error, value } = validateRegister(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  
  const { name, email, password } = value;
  
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('User with this email already exists', 409));
  }
  
  // Create user
  const user = await User.create({
    name,
    email,
    password
  });
  
  createSendToken(user, 201, res);
});

exports.login = catchAsync(async (req, res, next) => {
  // Validate input
  const { error, value } = validateLogin(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  
  const { email, password } = value;
  
  // Check if user exists && password is correct
  const user = await User.findOne({ email }).select('+password');
  
  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError('Incorrect email or password', 401));
  }
  
  // Check if account is active
  if (!user.isActive) {
    return next(new AppError('Your account has been deactivated. Please contact support.', 401));
  }
  
  createSendToken(user, 200, res);
});

exports.logout = (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Logged out successfully'
  });
};

exports.getMe = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    data: {
      user: req.user
    }
  });
});

exports.updatePassword = catchAsync(async (req, res, next) => {
  // Validate input
  const { error, value } = validatePasswordUpdate(req.body);
  if (error) {
    return next(new AppError(error.details[0].message, 400));
  }
  
  const { passwordCurrent, password } = value;
  
  // Get user from collection
  const user = await User.findById(req.user.id).select('+password');
  
  // Check if current password is correct
  if (!(await user.correctPassword(passwordCurrent, user.password))) {
    return next(new AppError('Your current password is wrong.', 401));
  }
  
  // If so, update password
  user.password = password;
  await user.save();
  
  // Log user in, send JWT
  createSendToken(user, 200, res);
});