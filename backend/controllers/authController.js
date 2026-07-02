const Learner = require('../models/Learner');
const generateToken = require('../utils/generateToken');

// @desc    Register a new learner
// @route   POST /api/auth/register
// @access  Public
const registerLearner = async (req, res) => {
  const {
    fullName,
    email,
    mobileNumber,
    age,
    gender,
    preferredLanguage,
    educationalBackground,
    password,
  } = req.body;

  try {
    // Check if learner already exists
    const existingLearner = await Learner.findOne({ email });
    if (existingLearner) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    // Create new learner
    const learner = await Learner.create({
      fullName,
      email,
      mobileNumber,
      age: Number(age),
      gender,
      preferredLanguage,
      educationalBackground,
      password,
    });

    const token = generateToken(learner._id);

    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      token,
      learner: {
        id: learner._id,
        fullName: learner.fullName,
        email: learner.email,
        mobileNumber: learner.mobileNumber,
        age: learner.age,
        gender: learner.gender,
        preferredLanguage: learner.preferredLanguage,
        educationalBackground: learner.educationalBackground,
        createdAt: learner.createdAt,
      },
    });
  } catch (error) {
    // Mongoose validation error
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages[0] });
    }
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error during registration.' });
  }
};

// @desc    Login learner
// @route   POST /api/auth/login
// @access  Public
const loginLearner = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.',
      });
    }

    // Find learner and include password
    const learner = await Learner.findOne({ email }).select('+password');
    if (!learner) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await learner.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = generateToken(learner._id);

    res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
      learner: {
        id: learner._id,
        fullName: learner.fullName,
        email: learner.email,
        mobileNumber: learner.mobileNumber,
        age: learner.age,
        gender: learner.gender,
        preferredLanguage: learner.preferredLanguage,
        educationalBackground: learner.educationalBackground,
        createdAt: learner.createdAt,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
};

// @desc    Get learner profile
// @route   GET /api/auth/profile
// @access  Private
const getLearnerProfile = async (req, res) => {
  try {
    const learner = req.learner;

    res.status(200).json({
      success: true,
      learner: {
        id: learner._id,
        fullName: learner.fullName,
        email: learner.email,
        mobileNumber: learner.mobileNumber,
        age: learner.age,
        gender: learner.gender,
        preferredLanguage: learner.preferredLanguage,
        educationalBackground: learner.educationalBackground,
        createdAt: learner.createdAt,
      },
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching profile.' });
  }
};

module.exports = { registerLearner, loginLearner, getLearnerProfile };
