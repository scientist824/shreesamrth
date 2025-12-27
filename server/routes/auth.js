const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const {
      name, email, password, classLevel, dateOfBirth, gender, schoolName,
      parentName, parentContact, parentEmail, address, emergencyContact,
      studentPhoto, notes
    } = req.body;

    // Validate required fields
    const requiredFields = [
      'name', 'email', 'password', 'classLevel', 'dateOfBirth', 'gender',
      'schoolName', 'parentName', 'parentContact', 'parentEmail', 'address',
      'emergencyContact'
    ];

    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({ 
          success: false, 
          message: `${field.charAt(0).toUpperCase() + field.slice(1)} is required` 
        });
      }
    }

    // Validate address structure
    if (!address.street || !address.city || !address.state || !address.pincode) {
      return res.status(400).json({ 
        success: false, 
        message: 'Complete address information is required' 
      });
    }

    // Validate emergency contact structure
    if (!emergencyContact.name || !emergencyContact.relationship || !emergencyContact.phone) {
      return res.status(400).json({ 
        success: false, 
        message: 'Complete emergency contact information is required' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'User with this email already exists' 
      });
    }

    // Create new user
    const user = new User({
      name,
      email,
      password,
      classLevel,
      dateOfBirth,
      gender,
      schoolName,
      parentName,
      parentContact,
      parentEmail,
      address,
      emergencyContact,
      studentPhoto: studentPhoto || null,
      notes: notes || ''
    });

    await user.save();

    // Return user data without password
    const userResponse = await User.findById(user._id).select('-password');
    
    res.status(201).json({
      success: true,
      user: {
        ...userResponse.toObject(),
        token: generateToken(user._id)
      }
    });
  } catch (error) {
    console.error(error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        success: false, 
        message: messages.join(', ') 
      });
    }
    
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // For testing without MongoDB
    // In a real app, we would check user credentials against the database
    // For testing, accept any email with password length >= 6
    if (password.length < 6) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Mock user data for testing
    const mockUserId = '60d0fe4f5311236168a109ca';
    
    res.json({
      success: true,
      user: {
        _id: mockUserId,
        name: 'Test User',
        email: email,
        classLevel: 10,
        token: generateToken(mockUserId)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user profile
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ success: false, message: 'User not authenticated' });
    }
    
    // For testing without MongoDB
    // In a real app, we would fetch the user from the database
    const user = {
      _id: req.user._id,
      name: 'Test User',
      email: 'test@example.com',
      classLevel: 10,
      isAdmin: false
    };
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, classLevel, currentPassword, newPassword } = req.body;
    
    // Find the user
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    // Update basic info
    if (name) user.name = name;
    if (classLevel) user.classLevel = classLevel;
    
    // If user wants to update password
    if (currentPassword && newPassword) {
      // Verify current password
      const isMatch = await user.comparePassword(currentPassword);
      
      if (!isMatch) {
        return res.status(400).json({ success: false, message: 'Current password is incorrect' });
      }
      
      // Set new password
      user.password = newPassword;
    }
    
    // Save updated user
    await user.save();
    
    // Return updated user without password
    const updatedUser = await User.findById(user._id).select('-password');
    
    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   GET /api/auth/users
// @desc    Get all users (admin only)
// @access  Private/Admin
router.get('/users', protect, async (req, res) => {
  try {
    // Check if user is admin (you'll need to add isAdmin field to your User model)
    if (!req.user.isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized as an admin' });
    }
    
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

module.exports = router;