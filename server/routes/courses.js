const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect } = require('../middleware/auth');

// @route   GET /api/courses
// @desc    Get all courses
// @access  Public
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json({ success: true, count: courses.length, courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   GET /api/courses/class/:classLevel
// @desc    Get courses by class level
// @access  Public
router.get('/class/:classLevel', async (req, res) => {
  try {
    const classLevel = parseInt(req.params.classLevel);
    
    if (isNaN(classLevel) || classLevel < 1 || classLevel > 10) {
      return res.status(400).json({ success: false, message: 'Invalid class level' });
    }
    
    const courses = await Course.find({ classLevel }).sort({ createdAt: -1 });
    res.json({ success: true, count: courses.length, courses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   GET /api/courses/:id
// @desc    Get course by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    res.json({ success: true, course });
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   POST /api/courses
// @desc    Create a new course
// @access  Private (Admin only - in a real app)
router.post('/', protect, async (req, res) => {
  try {
    const { title, classLevel, tutorName, fee, schedule, description } = req.body;
    
    const newCourse = new Course({
      title,
      classLevel,
      tutorName,
      fee,
      schedule,
      description
    });
    
    const course = await newCourse.save();
    res.status(201).json({ success: true, course });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/courses/:id
// @desc    Update a course
// @access  Private (Admin only - in a real app)
router.put('/:id', protect, async (req, res) => {
  try {
    const { title, classLevel, tutorName, fee, schedule, description } = req.body;
    
    let course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    // Update course
    course = await Course.findByIdAndUpdate(
      req.params.id,
      { title, classLevel, tutorName, fee, schedule, description },
      { new: true, runValidators: true }
    );
    
    res.json({ success: true, course });
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/courses/:id
// @desc    Delete a course
// @access  Private (Admin only - in a real app)
router.delete('/:id', protect, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    await course.deleteOne();
    
    res.json({ success: true, message: 'Course removed' });
  } catch (error) {
    console.error(error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

module.exports = router;