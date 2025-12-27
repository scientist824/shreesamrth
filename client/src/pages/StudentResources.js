import React, { useState, useEffect, useContext } from 'react';
import { FaSearch, FaDownload, FaEye, FaFilter, FaTimes, FaFilePdf, FaFileWord, FaFilePowerpoint, FaFileImage, FaFileVideo, FaFileAudio, FaFile } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

const StudentResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    classLevel: '',
    subject: '',
    topic: '',
    search: '',
    difficulty: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalResources: 0,
    hasNext: false,
    hasPrev: false
  });
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const { user } = useContext(AuthContext);

  const subjects = [
    'Mathematics', 'Science', 'English', 'Hindi', 'Social Studies',
    'Computer Science', 'Physics', 'Chemistry', 'Biology', 'History',
    'Geography', 'Economics', 'Literature', 'Grammar', 'Other'
  ];

  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  useEffect(() => {
    fetchResources();
  }, [filters, pagination.currentPage, sortBy, sortOrder]);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const params = new URLSearchParams({
        page: pagination.currentPage,
        limit: 12,
        sortBy,
        sortOrder,
        ...filters
      });

      const response = await axios.get(`/api/resources?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setResources(response.data.resources);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch resources');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const clearFilters = () => {
    setFilters({
      classLevel: '',
      subject: '',
      topic: '',
      search: '',
      difficulty: ''
    });
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  };

  const handleDownload = async (resource) => {
    try {
      const token = localStorage.getItem('token');
      
      // Record download
      await axios.post(`/api/resources/${resource._id}/download`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // Create download link
      const link = document.createElement('a');
      link.href = resource.fileUrl;
      link.download = resource.originalFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Update local state
      setResources(prev => 
        prev.map(r => 
          r._id === resource._id 
            ? { ...r, downloadCount: r.downloadCount + 1 }
            : r
        )
      );
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  const getFileIcon = (fileType) => {
    switch (fileType) {
      case 'pdf':
        return <FaFilePdf className="text-danger" />;
      case 'doc':
      case 'docx':
        return <FaFileWord className="text-primary" />;
      case 'ppt':
      case 'pptx':
        return <FaFilePowerpoint className="text-warning" />;
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return <FaFileImage className="text-success" />;
      case 'mp4':
        return <FaFileVideo className="text-info" />;
      case 'mp3':
        return <FaFileAudio className="text-secondary" />;
      default:
        return <FaFile className="text-muted" />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderResourceCard = (resource) => (
    <div key={resource._id} className="col-lg-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '15px' }}>
        <div className="card-body p-4">
          <div className="d-flex align-items-start justify-content-between mb-3">
            <div className="d-flex align-items-center">
              <div className="me-3" style={{ fontSize: '2rem' }}>
                {getFileIcon(resource.fileType)}
              </div>
              <div>
                <span className="badge bg-primary me-1">Class {resource.classLevel}</span>
                <span className="badge bg-secondary">{resource.subject}</span>
              </div>
            </div>
            <span className={`badge ${
              resource.difficulty === 'Beginner' ? 'bg-success' :
              resource.difficulty === 'Intermediate' ? 'bg-warning' : 'bg-danger'
            }`}>
              {resource.difficulty}
            </span>
          </div>

          <h5 className="card-title fw-bold mb-2" style={{ fontSize: '1.1rem' }}>
            {resource.title}
          </h5>
          
          <p className="card-text text-muted mb-3" style={{ fontSize: '0.9rem' }}>
            {resource.description.length > 100 
              ? `${resource.description.substring(0, 100)}...` 
              : resource.description
            }
          </p>

          <div className="mb-3">
            <small className="text-muted">
              <strong>Topic:</strong> {resource.topic}
            </small>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <small className="text-muted">
              <FaEye className="me-1" />
              {resource.viewCount} views
            </small>
            <small className="text-muted">
              <FaDownload className="me-1" />
              {resource.downloadCount} downloads
            </small>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              {formatFileSize(resource.fileSize)} • {formatDate(resource.createdAt)}
            </small>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => handleDownload(resource)}
            >
              <FaDownload className="me-1" />
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="py-5 bg-light min-vh-100">
      <div className="container">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="fw-bold mb-2">Student Resources</h1>
                <p className="text-muted mb-0">
                  Access study materials, notes, and educational content for your class
                </p>
              </div>
              <button
                className="btn btn-outline-primary"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FaFilter className="me-2" />
                {showFilters ? 'Hide' : 'Show'} Filters
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '15px' }}>
              <div className="card-body p-4">
                {/* Search Bar */}
                <form onSubmit={handleSearch} className="mb-3">
                  <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                      <FaSearch className="text-muted" />
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      placeholder="Search resources by title, description, or topic..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                    />
                    <button className="btn btn-primary" type="submit">
                      Search
                    </button>
                  </div>
                </form>

                {/* Filters */}
                {showFilters && (
                  <div className="row g-3">
                    <div className="col-md-2">
                      <label className="form-label fw-bold">Class</label>
                      <select
                        className="form-select"
                        value={filters.classLevel}
                        onChange={(e) => handleFilterChange('classLevel', e.target.value)}
                      >
                        <option value="">All Classes</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                          <option key={level} value={level}>Class {level}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="col-md-3">
                      <label className="form-label fw-bold">Subject</label>
                      <select
                        className="form-select"
                        value={filters.subject}
                        onChange={(e) => handleFilterChange('subject', e.target.value)}
                      >
                        <option value="">All Subjects</option>
                        {subjects.map(subject => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="col-md-3">
                      <label className="form-label fw-bold">Topic</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter topic..."
                        value={filters.topic}
                        onChange={(e) => handleFilterChange('topic', e.target.value)}
                      />
                    </div>
                    
                    <div className="col-md-2">
                      <label className="form-label fw-bold">Difficulty</label>
                      <select
                        className="form-select"
                        value={filters.difficulty}
                        onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                      >
                        <option value="">All Levels</option>
                        {difficulties.map(difficulty => (
                          <option key={difficulty} value={difficulty}>{difficulty}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="col-md-2 d-flex align-items-end">
                      <button
                        className="btn btn-outline-secondary w-100"
                        onClick={clearFilters}
                      >
                        <FaTimes className="me-2" />
                        Clear
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sort Options */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <span className="text-muted">
                  Showing {resources.length} of {pagination.totalResources} resources
                </span>
              </div>
              <div className="d-flex align-items-center">
                <label className="form-label me-2 mb-0">Sort by:</label>
                <select
                  className="form-select me-2"
                  style={{ width: 'auto' }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="createdAt">Date Added</option>
                  <option value="title">Title</option>
                  <option value="downloadCount">Downloads</option>
                  <option value="viewCount">Views</option>
                </select>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  {sortOrder === 'asc' ? '↑' : '↓'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        {loading ? (
          <div className="row">
            <div className="col-12 text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Loading resources...</p>
            </div>
          </div>
        ) : error ? (
          <div className="row">
            <div className="col-12">
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            </div>
          </div>
        ) : resources.length === 0 ? (
          <div className="row">
            <div className="col-12 text-center py-5">
              <div className="text-muted">
                <FaSearch style={{ fontSize: '3rem', opacity: 0.5 }} className="mb-3" />
                <h4>No resources found</h4>
                <p>Try adjusting your search criteria or filters</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="row">
            {resources.map(renderResourceCard)}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="row mt-5">
            <div className="col-12">
              <nav aria-label="Resources pagination">
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${!pagination.hasPrev ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
                      disabled={!pagination.hasPrev}
                    >
                      Previous
                    </button>
                  </li>
                  
                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                    <li key={page} className={`page-item ${page === pagination.currentPage ? 'active' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => setPagination(prev => ({ ...prev, currentPage: page }))}
                      >
                        {page}
                      </button>
                    </li>
                  ))}
                  
                  <li className={`page-item ${!pagination.hasNext ? 'disabled' : ''}`}>
                    <button
                      className="page-link"
                      onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
                      disabled={!pagination.hasNext}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentResources;
