const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  // Basic Information
  title: {
    type: String,
    required: [true, 'Resource title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Resource description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  
  // Categorization
  classLevel: {
    type: Number,
    required: [true, 'Class level is required'],
    min: [1, 'Class level must be between 1 and 10'],
    max: [10, 'Class level must be between 1 and 10']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
    enum: [
      'Mathematics', 'Science', 'English', 'Hindi', 'Social Studies',
      'Computer Science', 'Physics', 'Chemistry', 'Biology', 'History',
      'Geography', 'Economics', 'Literature', 'Grammar', 'Other'
    ]
  },
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    trim: true,
    maxlength: [100, 'Topic cannot exceed 100 characters']
  },
  
  // File Information
  fileName: {
    type: String,
    required: [true, 'File name is required'],
    trim: true
  },
  originalFileName: {
    type: String,
    required: [true, 'Original file name is required'],
    trim: true
  },
  fileUrl: {
    type: String,
    required: [true, 'File URL is required']
  },
  fileSize: {
    type: Number, // Size in bytes
    required: [true, 'File size is required']
  },
  fileType: {
    type: String,
    required: [true, 'File type is required'],
    enum: ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png', 'gif', 'mp4', 'mp3']
  },
  mimeType: {
    type: String,
    required: [true, 'MIME type is required']
  },
  
  // Metadata
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag cannot exceed 50 characters']
  }],
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  
  // Access Control
  isPublic: {
    type: Boolean,
    default: true
  },
  allowedClasses: [{
    type: Number,
    min: 1,
    max: 10
  }],
  
  // Statistics
  downloadCount: {
    type: Number,
    default: 0
  },
  viewCount: {
    type: Number,
    default: 0
  },
  
  // System Fields
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Uploader information is required']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  }
});

// Update the updatedAt field before saving
ResourceSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better search performance
ResourceSchema.index({ classLevel: 1, subject: 1, topic: 1 });
ResourceSchema.index({ title: 'text', description: 'text', topic: 'text' });
ResourceSchema.index({ tags: 1 });

// Virtual for formatted file size
ResourceSchema.virtual('formattedFileSize').get(function() {
  if (this.fileSize < 1024) {
    return `${this.fileSize} B`;
  } else if (this.fileSize < 1024 * 1024) {
    return `${(this.fileSize / 1024).toFixed(1)} KB`;
  } else if (this.fileSize < 1024 * 1024 * 1024) {
    return `${(this.fileSize / (1024 * 1024)).toFixed(1)} MB`;
  } else {
    return `${(this.fileSize / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  }
});

// Virtual for file type icon
ResourceSchema.virtual('fileTypeIcon').get(function() {
  const iconMap = {
    'pdf': 'fas fa-file-pdf',
    'doc': 'fas fa-file-word',
    'docx': 'fas fa-file-word',
    'ppt': 'fas fa-file-powerpoint',
    'pptx': 'fas fa-file-powerpoint',
    'jpg': 'fas fa-file-image',
    'jpeg': 'fas fa-file-image',
    'png': 'fas fa-file-image',
    'gif': 'fas fa-file-image',
    'mp4': 'fas fa-file-video',
    'mp3': 'fas fa-file-audio'
  };
  return iconMap[this.fileType] || 'fas fa-file';
});

// Ensure virtual fields are serialized
ResourceSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Resource', ResourceSchema);
