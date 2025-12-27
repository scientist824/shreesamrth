import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [activeTab, setActiveTab] = useState('courses');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Check if user is admin (this would be based on your user model)
  const isAdmin = user && user.isAdmin;
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch courses
        const coursesRes = await api.get('/courses');
        setCourses(coursesRes.data);
        
        // Fetch users (admin only)
        if (isAdmin) {
          const usersRes = await api.get('/auth/users');
          setUsers(usersRes.data);
          
          // Fetch contact submissions
          const contactsRes = await api.get('/contact');
          setContacts(contactsRes.data);
        }
        
        setLoading(false);
      } catch (err) {
        setError('Failed to load data. Please try again.');
        setLoading(false);
        console.error(err);
      }
    };
    
    fetchData();
  }, [isAdmin]);
  
  // If user is not admin, redirect or show access denied
  if (!isAdmin) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Access Denied</h4>
          <p>You do not have permission to access the admin dashboard.</p>
          <hr />
          <p className="mb-0">
            <Link to="/dashboard" className="btn btn-primary">
              Go to Student Dashboard
            </Link>
          </p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container-fluid py-5">
      <div className="row">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">Admin Dashboard</h5>
              <div className="list-group mt-3">
                <button
                  className={`list-group-item list-group-item-action ${activeTab === 'courses' ? 'active' : ''}`}
                  onClick={() => setActiveTab('courses')}
                >
                  Manage Courses
                </button>
                <button
                  className={`list-group-item list-group-item-action ${activeTab === 'users' ? 'active' : ''}`}
                  onClick={() => setActiveTab('users')}
                >
                  Manage Users
                </button>
                <button
                  className={`list-group-item list-group-item-action ${activeTab === 'contacts' ? 'active' : ''}`}
                  onClick={() => setActiveTab('contacts')}
                >
                  Contact Submissions
                </button>
                <Link
                  to="/admin/resources"
                  className="list-group-item list-group-item-action"
                >
                  Resource Management
                </Link>
              </div>
            </div>
          </div>
          
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Quick Stats</h6>
              <div className="d-flex justify-content-between my-2">
                <span>Total Courses:</span>
                <span className="badge rounded-pill" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>{courses.length}</span>
              </div>
              <div className="d-flex justify-content-between my-2">
                <span>Total Users:</span>
                <span className="badge bg-success rounded-pill">{users.length}</span>
              </div>
              <div className="d-flex justify-content-between my-2">
                <span>Contact Messages:</span>
                <span className="badge bg-info rounded-pill">{contacts.length}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-9">
          {loading ? (
            <div className="d-flex justify-content-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                {activeTab === 'courses' && (
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 className="card-title mb-0">Manage Courses</h5>
                      <Link to="/admin/courses/new" className="btn btn-primary btn-sm">
                        <i className="bi bi-plus-circle me-1"></i> Add New Course
                      </Link>
                    </div>
                    
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>Title</th>
                            <th>Class</th>
                            <th>Tutor</th>
                            <th>Fee</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {courses.length > 0 ? (
                            courses.map((course) => (
                              <tr key={course._id}>
                                <td>{course.title}</td>
                                <td>Class {course.classLevel}</td>
                                <td>{course.tutorName}</td>
                                <td>₹{course.fee}</td>
                                <td>
                                  <Link to={`/admin/courses/edit/${course._id}`} className="btn btn-sm btn-outline-primary me-2">
                                    Edit
                                  </Link>
                                  <button className="btn btn-sm btn-outline-danger">
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan="5" className="text-center">
                                No courses found. Add your first course!
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                
                {activeTab === 'users' && (
                  <div>
                    <h5 className="card-title mb-4">Manage Users</h5>
                    <div className="table-responsive">
                      <table className="table table-hover">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Class</th>
                            <th>Joined</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {users.length > 0 ? (
                            users.map((user) => (
                              <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.classLevel ? `Class ${user.classLevel}` : 'N/A'}</td>
                                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                                <td>
                                  <button className="btn btn-sm btn-outline-primary me-2">
                                    View
                                  </button>
                                  <button className="btn btn-sm btn-outline-danger">
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan="5" className="text-center">
                                No users found.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
                
                {activeTab === 'contacts' && (
                  <div>
                    <h5 className="card-title mb-4">Contact Form Submissions</h5>
                    <div className="accordion" id="contactAccordion">
                      {contacts.length > 0 ? (
                        contacts.map((contact, index) => (
                          <div className="accordion-item" key={contact._id}>
                            <h2 className="accordion-header" id={`heading${index}`}>
                              <button
                                className="accordion-button collapsed"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target={`#collapse${index}`}
                                aria-expanded="false"
                                aria-controls={`collapse${index}`}
                              >
                                <div className="d-flex w-100 justify-content-between align-items-center">
                                  <span>
                                    <strong>{contact.subject}</strong> - {contact.name}
                                  </span>
                                  <small className="text-muted ms-3">
                                    {new Date(contact.createdAt).toLocaleDateString()}
                                  </small>
                                </div>
                              </button>
                            </h2>
                            <div
                              id={`collapse${index}`}
                              className="accordion-collapse collapse"
                              aria-labelledby={`heading${index}`}
                              data-bs-parent="#contactAccordion"
                            >
                              <div className="accordion-body">
                                <p><strong>Email:</strong> {contact.email}</p>
                                <p><strong>Message:</strong></p>
                                <p className="border-start ps-3 py-2">{contact.message}</p>
                                <div className="d-flex justify-content-end">
                                  <button className="btn btn-sm btn-outline-primary me-2">
                                    Mark as Resolved
                                  </button>
                                  <button className="btn btn-sm btn-outline-danger">
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="alert alert-info">
                          No contact form submissions yet.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;