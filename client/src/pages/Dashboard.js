import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import api from '../utils/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserCourses = async () => {
      try {
        // Fetch courses for the user's class level
        const res = await api.get(`/courses/class/${user.classLevel}`);
        setCourses(res.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load courses. Please try again later.');
        setLoading(false);
        console.error('Error fetching courses:', err);
      }
    };

    fetchUserCourses();
  }, [user.classLevel]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-5">
      <div className="container">
        {/* Welcome Section */}
        <div className="row mb-5">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="display-5 fw-bold mb-3">Welcome, {user.name}!</h1>
            <p className="lead text-muted">
              Your personalized dashboard for Class {user.classLevel} courses and resources.
            </p>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="row mb-5">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h4 className="card-title mb-4">Your Profile</h4>
                
                <div className="d-flex align-items-center mb-4">
                  <div className="text-white rounded-circle p-3 me-3" style={{ backgroundColor: 'var(--primary)' }}>
                    <i className="bi bi-person-fill fs-4"></i>
                  </div>
                  <div>
                    <h5 className="mb-0">{user.name}</h5>
                    <p className="text-muted mb-0">Student</p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-muted mb-1">Email</p>
                  <p className="fw-bold mb-0">{user.email}</p>
                </div>
                
                <div className="mb-3">
                  <p className="text-muted mb-1">Class Level</p>
                  <p className="fw-bold mb-0">Class {user.classLevel}</p>
                </div>
                
                <div className="mb-3">
                  <p className="text-muted mb-1">Joined On</p>
                  <p className="fw-bold mb-0">{new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
                
                <Link to="/profile" className="btn btn-outline-primary w-100 mt-3">
                  Edit Profile
                </Link>
                
                <Link to="/resources" className="btn btn-primary w-100 mt-2">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Study Resources
                </Link>
              </div>
            </div>
          </div>
          
          {/* Enrolled Courses */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h4 className="card-title mb-4">Your Courses</h4>
                
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}
                
                {courses.length === 0 ? (
                  <div className="text-center py-5">
                    <div className="mb-3">
                      <i className="bi bi-journal-x fs-1 text-muted"></i>
                    </div>
                    <h5>No courses found for Class {user.classLevel}</h5>
                    <p className="text-muted mb-4">
                      We couldn't find any courses for your class level at the moment.
                    </p>
                    <Link to="/courses" className="btn btn-primary">
                      Browse All Courses
                    </Link>
                  </div>
                ) : (
                  <div className="row g-4">
                    {courses.map((course) => (
                      <div key={course._id} className="col-md-6">
                        <div className="card h-100 border">
                          <div className="card-body">
                            <h5 className="card-title">{course.title}</h5>
                            <p className="text-muted mb-2">Tutor: {course.tutorName}</p>
                            <p className="text-muted mb-3">
                              <i className="bi bi-clock me-1"></i> {course.schedule}
                            </p>
                            <Link to={`/courses/${course._id}`} className="btn btn-sm btn-outline-primary">
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Links and Resources */}
        <div className="row">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <h4 className="card-title mb-4">Quick Links & Resources</h4>
                
                <div className="row g-4">
                  <div className="col-md-3 col-6">
                    <div className="text-center p-3">
                      <div className="bg-light rounded-circle p-3 d-inline-block mb-3">
                        <i className="bi bi-journal-text fs-3 text-primary"></i>
                      </div>
                      <h5 className="mb-2">Study Materials</h5>
                      <p className="text-muted small mb-0">Access notes and worksheets</p>
                    </div>
                  </div>
                  
                  <div className="col-md-3 col-6">
                    <div className="text-center p-3">
                      <div className="bg-light rounded-circle p-3 d-inline-block mb-3">
                        <i className="bi bi-calendar-check fs-3 text-primary"></i>
                      </div>
                      <h5 className="mb-2">Schedule</h5>
                      <p className="text-muted small mb-0">View your class timetable</p>
                    </div>
                  </div>
                  
                  <div className="col-md-3 col-6">
                    <div className="text-center p-3">
                      <div className="bg-light rounded-circle p-3 d-inline-block mb-3">
                        <i className="bi bi-file-earmark-text fs-3 text-primary"></i>
                      </div>
                      <h5 className="mb-2">Assignments</h5>
                      <p className="text-muted small mb-0">Submit and track homework</p>
                    </div>
                  </div>
                  
                  <div className="col-md-3 col-6">
                    <div className="text-center p-3">
                      <div className="bg-light rounded-circle p-3 d-inline-block mb-3">
                        <i className="bi bi-graph-up fs-3 text-primary"></i>
                      </div>
                      <h5 className="mb-2">Progress</h5>
                      <p className="text-muted small mb-0">Track your performance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;