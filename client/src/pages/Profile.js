import React, { useState, useContext, useEffect } from 'react';
import AuthContext  from '../context/AuthContext';
import api from '../utils/api';

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    classLevel: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [passwordSection, setPasswordSection] = useState(false);
  
  // Populate form with user data when component mounts
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        classLevel: user.classLevel || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    }
  }, [user]);
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear messages when user starts typing
    if (message) setMessage(null);
    if (error) setError(null);
  };
  
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);
      
      // Create update object with only the fields to update
      const updateData = {
        name: formData.name,
        classLevel: formData.classLevel
      };
      
      // Add password fields if password section is open and passwords are provided
      if (passwordSection && formData.currentPassword && formData.newPassword) {
        // Validate passwords
        if (formData.newPassword !== formData.confirmPassword) {
          setError('New passwords do not match');
          setLoading(false);
          return;
        }
        
        if (formData.newPassword.length < 6) {
          setError('New password must be at least 6 characters long');
          setLoading(false);
          return;
        }
        
        updateData.currentPassword = formData.currentPassword;
        updateData.newPassword = formData.newPassword;
      }
      
      // Send update request
      const res = await api.put('/auth/profile', updateData);
      
      // Update context with new user data
      updateUser(res.data);
      
      setMessage('Profile updated successfully');
      
      // Clear password fields
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      
      setLoading(false);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile. Please try again.');
      setLoading(false);
    }
  };
  
  return (
    <div className="py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-1">Your Profile</h2>
                  <p className="text-muted">Update your personal information</p>
                </div>
                
                {message && (
                  <div className="alert alert-success" role="alert">
                    {message}
                  </div>
                )}
                
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}
                
                <form onSubmit={handleProfileUpdate}>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      disabled
                    />  
                    <div className="form-text">Email cannot be changed</div>
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="classLevel" className="form-label">Class Level</label>
                    <select
                      className="form-select"
                      id="classLevel"
                      name="classLevel"
                      value={formData.classLevel}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select your class</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                        <option key={level} value={level}>
                          Class {level}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="mb-4">
                    <button 
                      type="button" 
                      className="btn btn-link p-0" 
                      onClick={() => setPasswordSection(!passwordSection)}
                    >
                      {passwordSection ? 'Hide Password Change' : 'Change Password'}
                    </button>
                  </div>
                  
                  {passwordSection && (
                    <div className="password-section border rounded p-3 mb-4">
                      <h5 className="mb-3">Change Password</h5>
                      
                      <div className="mb-3">
                        <label htmlFor="currentPassword" className="form-label">Current Password</label>
                        <input
                          type="password"
                          className="form-control"
                          id="currentPassword"
                          name="currentPassword"
                          value={formData.currentPassword}
                          onChange={handleChange}
                          placeholder="Enter your current password"
                        />
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="newPassword" className="form-label">New Password</label>
                        <input
                          type="password"
                          className="form-control"
                          id="newPassword"
                          name="newPassword"
                          value={formData.newPassword}
                          onChange={handleChange}
                          placeholder="Create a new password"
                        />
                        <div className="form-text">Password must be at least 6 characters long</div>
                      </div>
                      
                      <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
                        <input
                          type="password"
                          className="form-control"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Confirm your new password"
                        />
                      </div>
                    </div>
                  )}
                  
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Updating...
                        </>
                      ) : (
                        'Update Profile'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;