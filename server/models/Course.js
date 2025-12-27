const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true
  },
  classLevel: {
    type: Number,
    required: [true, 'Class level is required'],
    min: [1, 'Class level must be between 1 and 10'],
    max: [10, 'Class level must be between 1 and 10']
  },
  tutorName: {
    type: String,
    required: [true, 'Tutor name is required'],
    trim: true
  },
  fee: {
    type: Number,
    required: [true, 'Fee is required'],
    min: [0, 'Fee cannot be negative']
  },
  schedule: {
    type: String,
    required: [true, 'Schedule is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Course', CourseSchema);