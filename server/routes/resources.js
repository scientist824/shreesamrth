const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const Resource = require('../models/Resource');
const { protect } = require('../middleware/auth');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'video/mp4',
    'audio/mpeg'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only PDF, DOC, DOCX, PPT, PPTX, images, MP4, and MP3 files are allowed.'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  }
});

// @route   POST /api/resources/upload
// @desc    Upload a new resource (Admin only)
// @access  Private/Admin
router.post('/upload', protect, upload.single('file'), async (req, res) => {
  try {
    // Check if user is admin
    if (!req.user.isAdmin) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized. Admin access required.' 
      });
    }

    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please upload a file' 
      });
    }

    const {
      title, description, classLevel, subject, topic,
      tags, difficulty, isPublic, allowedClasses
    } = req.body;

    // Validate required fields
    if (!title || !description || !classLevel || !subject || !topic) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    // Determine file type from extension
    const fileExtension = path.extname(req.file.originalname).toLowerCase();
    const fileTypeMap = {
      '.pdf': 'pdf',
      '.doc': 'doc',
      '.docx': 'docx',
      '.ppt': 'ppt',
      '.pptx': 'pptx',
      '.jpg': 'jpg',
      '.jpeg': 'jpeg',
      '.png': 'png',
      '.gif': 'gif',
      '.mp4': 'mp4',
      '.mp3': 'mp3'
    };

    const fileType = fileTypeMap[fileExtension];
    if (!fileType) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid file type' 
      });
    }

    // Create resource
    const resource = new Resource({
      title,
      description,
      classLevel: parseInt(classLevel),
      subject,
      topic,
      fileName: req.file.filename,
      originalFileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`, // For local storage
      fileSize: req.file.size,
      fileType,
      mimeType: req.file.mimetype,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      difficulty: difficulty || 'Beginner',
      isPublic: isPublic === 'true',
      allowedClasses: allowedClasses ? allowedClasses.split(',').map(c => parseInt(c.trim())) : [parseInt(classLevel)],
      uploadedBy: req.user._id
    });

    await resource.save();

    res.status(201).json({
      success: true,
      message: 'Resource uploaded successfully',
      resource
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   GET /api/resources
// @desc    Get all resources with filters
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const {
      classLevel, subject, topic, search, difficulty,
      page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    // Check if user is admin or filter by allowed classes
    if (!req.user.isAdmin) {
      filter.$or = [
        { isPublic: true },
        { allowedClasses: req.user.classLevel }
      ];
    }

    if (classLevel) filter.classLevel = parseInt(classLevel);
    if (subject) filter.subject = subject;
    if (topic) filter.topic = { $regex: topic, $options: 'i' };
    if (difficulty) filter.difficulty = difficulty;

    // Search functionality
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { topic: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Sorting
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const resources = await Resource.find(filter)
      .populate('uploadedBy', 'name')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Resource.countDocuments(filter);

    res.json({
      success: true,
      resources,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalResources: total,
        hasNext: skip + resources.length < total,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   GET /api/resources/:id
// @desc    Get a specific resource
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate('uploadedBy', 'name');

    if (!resource) {
      return res.status(404).json({ 
        success: false, 
        message: 'Resource not found' 
      });
    }

    // Check access permissions
    if (!req.user.isAdmin) {
      if (!resource.isPublic && !resource.allowedClasses.includes(req.user.classLevel)) {
        return res.status(403).json({ 
          success: false, 
          message: 'Access denied' 
        });
      }
    }

    // Increment view count
    resource.viewCount += 1;
    await resource.save();

    res.json({
      success: true,
      resource
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   PUT /api/resources/:id
// @desc    Update a resource (Admin only)
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized. Admin access required.' 
      });
    }

    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ 
        success: false, 
        message: 'Resource not found' 
      });
    }

    const {
      title, description, classLevel, subject, topic,
      tags, difficulty, isPublic, allowedClasses
    } = req.body;

    // Update fields
    if (title) resource.title = title;
    if (description) resource.description = description;
    if (classLevel) resource.classLevel = parseInt(classLevel);
    if (subject) resource.subject = subject;
    if (topic) resource.topic = topic;
    if (tags) resource.tags = tags.split(',').map(tag => tag.trim());
    if (difficulty) resource.difficulty = difficulty;
    if (isPublic !== undefined) resource.isPublic = isPublic === 'true';
    if (allowedClasses) resource.allowedClasses = allowedClasses.split(',').map(c => parseInt(c.trim()));

    await resource.save();

    res.json({
      success: true,
      message: 'Resource updated successfully',
      resource
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   DELETE /api/resources/:id
// @desc    Delete a resource (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized. Admin access required.' 
      });
    }

    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ 
        success: false, 
        message: 'Resource not found' 
      });
    }

    // Soft delete
    resource.isActive = false;
    await resource.save();

    res.json({
      success: true,
      message: 'Resource deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   POST /api/resources/:id/download
// @desc    Record a download (increment download count)
// @access  Private
router.post('/:id/download', protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ 
        success: false, 
        message: 'Resource not found' 
      });
    }

    // Check access permissions
    if (!req.user.isAdmin) {
      if (!resource.isPublic && !resource.allowedClasses.includes(req.user.classLevel)) {
        return res.status(403).json({ 
          success: false, 
          message: 'Access denied' 
        });
      }
    }

    // Increment download count
    resource.downloadCount += 1;
    await resource.save();

    res.json({
      success: true,
      message: 'Download recorded successfully',
      downloadCount: resource.downloadCount
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

// @route   GET /api/resources/stats/overview
// @desc    Get resource statistics (Admin only)
// @access  Private/Admin
router.get('/stats/overview', protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized. Admin access required.' 
      });
    }

    const totalResources = await Resource.countDocuments({ isActive: true });
    const totalDownloads = await Resource.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: '$downloadCount' } } }
    ]);
    const totalViews = await Resource.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: null, total: { $sum: '$viewCount' } } }
    ]);

    const resourcesBySubject = await Resource.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$subject', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    const resourcesByClass = await Resource.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$classLevel', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      stats: {
        totalResources,
        totalDownloads: totalDownloads[0]?.total || 0,
        totalViews: totalViews[0]?.total || 0,
        resourcesBySubject,
        resourcesByClass
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error', 
      error: error.message 
    });
  }
});

module.exports = router;
