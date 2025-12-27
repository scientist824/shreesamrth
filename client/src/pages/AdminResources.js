import React, { useState, useEffect, useContext } from 'react';
import { FaUpload, FaSearch, FaDownload, FaEye, FaFilter, FaTimes, FaTrash, FaChartBar } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

const AdminResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    classLevel: '',
    subject: '',
    topic: '',
    file: null
  });

  const { user } = useContext(AuthContext);

  const subjects = [
    'Mathematics', 'Science', 'English', 'Hindi', 'Social Studies',
    'Computer Science', 'Physics', 'Chemistry', 'Biology', 'History',
    'Geography', 'Economics', 'Literature', 'Grammar', 'Other'
  ];

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/resources', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        setResources(response.data.resources);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch resources');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadForm(prev => ({ ...prev, file }));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!uploadForm.file) {
      setError('Please select a file to upload');
      return;
    }

    try {
      setUploading(true);
      setError(null);
      
      const token = localStorage.getItem('token');
      const formData = new FormData();
      
      formData.append('file', uploadForm.file);
      formData.append('title', uploadForm.title);
      formData.append('description', uploadForm.description);
      formData.append('classLevel', uploadForm.classLevel);
      formData.append('subject', uploadForm.subject);
      formData.append('topic', uploadForm.topic);

      const response = await axios.post('/api/resources/upload', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data.success) {
        setShowUploadModal(false);
        setUploadForm({
          title: '',
          description: '',
          classLevel: '',
          subject: '',
          topic: '',
          file: null
        });
        fetchResources();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (resourceId) => {
    if (!window.confirm('Are you sure you want to delete this resource?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/resources/${resourceId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchResources();
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  return (
    <div className="py-5 bg-light min-vh-100">
      <div className="container">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="fw-bold mb-2">Resource Management</h1>
                <p className="text-muted mb-0">Upload and manage study materials</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => setShowUploadModal(true)}
              >
                <FaUpload className="me-2" />
                Upload Resource
              </button>
            </div>
          </div>
        </div>

        {/* Resources List */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger" role="alert">{error}</div>
        ) : (
          <div className="row">
            {resources.map(resource => (
              <div key={resource._id} className="col-lg-4 col-md-6 mb-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <span className="badge bg-primary me-1">Class {resource.classLevel}</span>
                        <span className="badge bg-secondary">{resource.subject}</span>
                      </div>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDelete(resource._id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                    
                    <h5 className="card-title">{resource.title}</h5>
                    <p className="card-text text-muted">{resource.description}</p>
                    
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <FaEye className="me-1" />
                        {resource.viewCount} views
                      </small>
                      <small className="text-muted">
                        <FaDownload className="me-1" />
                        {resource.downloadCount} downloads
                      </small>
                    </div>
                    
                    <div className="mt-3">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => window.open(resource.fileUrl, '_blank')}
                      >
                        <FaDownload className="me-1" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Upload New Resource</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowUploadModal(false)}
                  ></button>
                </div>
                <form onSubmit={handleUpload}>
                  <div className="modal-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Title *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={uploadForm.title}
                          onChange={(e) => setUploadForm(prev => ({ ...prev, title: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Class Level *</label>
                        <select
                          className="form-select"
                          value={uploadForm.classLevel}
                          onChange={(e) => setUploadForm(prev => ({ ...prev, classLevel: e.target.value }))}
                          required
                        >
                          <option value="">Select Class</option>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                            <option key={level} value={level}>Class {level}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Subject *</label>
                        <select
                          className="form-select"
                          value={uploadForm.subject}
                          onChange={(e) => setUploadForm(prev => ({ ...prev, subject: e.target.value }))}
                          required
                        >
                          <option value="">Select Subject</option>
                          {subjects.map(subject => (
                            <option key={subject} value={subject}>{subject}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label">Topic *</label>
                        <input
                          type="text"
                          className="form-control"
                          value={uploadForm.topic}
                          onChange={(e) => setUploadForm(prev => ({ ...prev, topic: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Description *</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={uploadForm.description}
                        onChange={(e) => setUploadForm(prev => ({ ...prev, description: e.target.value }))}
                        required
                      ></textarea>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">File *</label>
                      <input
                        type="file"
                        className="form-control"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.mp3"
                        required
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowUploadModal(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={uploading}
                    >
                      {uploading ? 'Uploading...' : 'Upload Resource'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminResources;
