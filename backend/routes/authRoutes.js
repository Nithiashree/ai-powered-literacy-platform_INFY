const express = require('express');
const router = express.Router();
const {
  registerLearner,
  loginLearner,
  getLearnerProfile,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/auth/register
router.post('/register', registerLearner);

// @route   POST /api/auth/login
router.post('/login', loginLearner);

// @route   GET /api/auth/profile
router.get('/profile', protect, getLearnerProfile);

module.exports = router;
