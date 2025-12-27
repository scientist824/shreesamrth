import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/courses/${id}`);
        setCourse(res.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch course details. Please try again later.');
        setLoading(false);
        console.error('Error fetching course:', err);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading course details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
        <Link to="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  // Temporary mock data for development (will be replaced by API data)
  const mockCourse = {
    _id: id,
    title: 'Mathematics',
    classLevel: 10,
    tutorName: 'Amit Sharma',
    fee: 2000,
    schedule: 'Mon, Wed, Fri - 4:00 PM to 5:30 PM',
    description: 'Comprehensive mathematics course for Class 10 students covering algebra, geometry, trigonometry, and statistics.',
    topics: [
      'Algebra: Polynomials, Quadratic Equations, Arithmetic Progressions',
      'Geometry: Triangles, Circles, Constructions',
      'Trigonometry: Introduction to Trigonometry, Heights and Distances',
      'Statistics: Mean, Median, Mode, Cumulative Frequency',
      'Probability: Simple Problems on Single Events'
    ],
    benefits: [
      'Thorough preparation for board examinations',
      'Regular practice tests and assessments',
      'Personalized attention to address individual learning needs',
      'Focus on problem-solving techniques',
      'Comprehensive study materials provided'
    ]
  };

  // Use mock data for development
  const displayCourse = course || mockCourse;

  return (
    <div className="py-5">
      <div className="container">
        <div className="mb-4">
          <Link to="/courses" className="btn btn-outline-primary">
            <i className="bi bi-arrow-left me-2"></i>Back to Courses
          </Link>
        </div>

        <div className="row">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-primary fs-6" style={{ backgroundColor: 'var(--primary) !important' }}>Class {displayCourse.classLevel}</span>
                  <span className="text-muted fs-5">₹{displayCourse.fee}/month</span>
                </div>
                <h1 className="card-title mb-4">{displayCourse.title}</h1>
                <div className="mb-4">
                  <p className="card-text fs-5 mb-1">
                    <strong>Tutor:</strong> {displayCourse.tutorName}
                  </p>
                  <p className="card-text fs-5 mb-3">
                    <strong>Schedule:</strong> {displayCourse.schedule}
                  </p>
                </div>
                <div className="mb-4">
                  <h4>Course Description</h4>
                  <p className="card-text">{displayCourse.description}</p>
                </div>

                <div className="mb-4">
                  <h4>What You'll Learn</h4>
                  <ul className="list-group list-group-flush">
                    {displayCourse.topics.map((topic, index) => (
                      <li key={index} className="list-group-item ps-0 border-0">
                        <i className="bi bi-check-circle-fill text-success me-2"></i>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4>Benefits</h4>
                  <ul className="list-group list-group-flush">
                    {displayCourse.benefits.map((benefit, index) => (
                      <li key={index} className="list-group-item ps-0 border-0">
                        <i className="bi bi-star-fill text-warning me-2"></i>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm sticky-top" style={{ top: '20px' }}>
              <div className="card-body">
                <h4 className="card-title mb-4">Enroll in this Course</h4>
                <div className="d-grid gap-2">
                  <Link to="/register" className="btn btn-primary btn-lg">
                    Register Now
                  </Link>
                  <Link to="/contact" className="btn btn-outline-primary">
                    Contact for Inquiry
                  </Link>
                </div>

                <hr className="my-4" />

                <h5>Course Details</h5>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="bi bi-calendar3 me-2"></i>
                    <strong>Duration:</strong> 3 months
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-clock me-2"></i>
                    <strong>Hours:</strong> 4.5 hours/week
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-book me-2"></i>
                    <strong>Study Material:</strong> Included
                  </li>
                  <li className="mb-2">
                    <i className="bi bi-graph-up me-2"></i>
                    <strong>Assessments:</strong> Weekly
                  </li>
                </ul>

                <hr className="my-4" />

                <h5>Need Help?</h5>
                <p className="mb-3">
                  Have questions about this course? Contact us for more information.
                </p>
                <div className="d-grid">
                  <Link to="/contact" className="btn btn-outline-secondary">
                    <i className="bi bi-chat-dots me-2"></i>Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="mb-4">Related Courses</h3>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-primary" style={{ backgroundColor: 'var(--primary) !important' }}>Class {displayCourse.classLevel}</span>
                    <span className="text-muted">₹2200/month</span>
                  </div>
                  <h5 className="card-title">Science</h5>
                  <p className="card-text text-muted mb-1">
                    <strong>Tutor:</strong> Priya Desai
                  </p>
                  <p className="card-text text-muted mb-3">
                    <strong>Schedule:</strong> Tue, Thu, Sat - 4:00 PM to 5:30 PM
                  </p>
                  <p className="card-text">Complete science course covering physics, chemistry, and biology with practical demonstrations.</p>
                </div>
                <div className="card-footer bg-white border-top-0">
                  <Link
                    to={`/courses/2`}
                    className="btn btn-outline-primary w-100"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-primary" style={{ backgroundColor: 'var(--primary) !important' }}>Class {displayCourse.classLevel}</span>
                    <span className="text-muted">₹1800/month</span>
                  </div>
                  <h5 className="card-title">English</h5>
                  <p className="card-text text-muted mb-1">
                    <strong>Tutor:</strong> Rajesh Kumar
                  </p>
                  <p className="card-text text-muted mb-3">
                    <strong>Schedule:</strong> Mon, Wed, Fri - 6:00 PM to 7:30 PM
                  </p>
                  <p className="card-text">English language and literature course focusing on grammar, comprehension, and writing skills.</p>
                </div>
                <div className="card-footer bg-white border-top-0">
                  <Link
                    to={`/courses/3`}
                    className="btn btn-outline-primary w-100"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-primary" style={{ backgroundColor: 'var(--primary) !important' }}>Class {displayCourse.classLevel - 1}</span>
                    <span className="text-muted">₹1900/month</span>
                  </div>
                  <h5 className="card-title">Mathematics</h5>
                  <p className="card-text text-muted mb-1">
                    <strong>Tutor:</strong> Sunil Verma
                  </p>
                  <p className="card-text text-muted mb-3">
                    <strong>Schedule:</strong> Mon, Wed, Fri - 3:00 PM to 4:30 PM
                  </p>
                  <p className="card-text">Mathematics course for the previous class level to build a strong foundation.</p>
                </div>
                <div className="card-footer bg-white border-top-0">
                  <Link
                    to={`/courses/4`}
                    className="btn btn-outline-primary w-100"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;