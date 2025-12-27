import React from 'react';
import { Link } from 'react-router-dom';
import heroBackground from '../assets/images/backgrounds/hero-background.svg';
import registerImg from '../assets/images/registerimg.png';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="text-white py-5" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold">Welcome to Shree Samarth Classes</h1>
              <p className="lead">
                Providing quality education for students from Class 1 to Class 10
              </p>
              <Link to="/courses" className="btn btn-light btn-lg mt-3">
                Explore Courses
              </Link>
            </div>
            <div className="col-md-6 d-none d-md-block">
              <img
                src={registerImg}
                alt="Education"
                className="img-fluid rounded"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-book fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Expert Teachers</h5>
                  <p className="card-text">
                    Our faculty consists of experienced teachers who are experts in their subjects.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-graph-up fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Personalized Attention</h5>
                  <p className="card-text">
                    Small batch sizes ensure that each student receives individual attention.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-trophy fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Proven Results</h5>
                  <p className="card-text">
                    Our students consistently achieve excellent results in their academics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Preview Section */}
      <div className="py-5 bg-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Popular Courses</h2>
            <Link to="/courses" className="btn btn-primary">
              View All
            </Link>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <span className="badge bg-primary mb-2">Class 10</span>
                  <h5 className="card-title">Mathematics</h5>
                  <p className="card-text">Comprehensive mathematics course for Class 10 students.</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted">₹2000/month</span>
                    <Link to="/courses/1" className="btn btn-sm btn-outline-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <span className="badge bg-primary mb-2">Class 8</span>
                  <h5 className="card-title">Science</h5>
                  <p className="card-text">Complete science course covering physics, chemistry, and biology.</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted">₹1800/month</span>
                    <Link to="/courses/2" className="btn btn-sm btn-outline-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <span className="badge bg-primary mb-2">Class 5</span>
                  <h5 className="card-title">English</h5>
                  <p className="card-text">English language and literature course for primary students.</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted">₹1500/month</span>
                    <Link to="/courses/3" className="btn btn-sm btn-outline-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">What Our Students Say</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="mb-3 text-warning">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <p className="card-text">
                    "The teachers at Shree Samarth Classes helped me improve my grades significantly. Their teaching methods are excellent!"
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="flex-shrink-0">
                      <img
                        src="https://via.placeholder.com/50x50"
                        alt="Student"
                        className="rounded-circle"
                      />
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-0">Rahul Sharma</h6>
                      <small className="text-muted">Class 10 Student</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="mb-3 text-warning">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>
                  <p className="card-text">
                    "My daughter has shown remarkable improvement in her studies since joining Shree Samarth Classes. Highly recommended!"
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="flex-shrink-0">
                      <img
                        src="https://via.placeholder.com/50x50"
                        alt="Parent"
                        className="rounded-circle"
                      />
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-0">Priya Patel</h6>
                      <small className="text-muted">Parent</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="mb-3 text-warning">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-half"></i>
                  </div>
                  <p className="card-text">
                    "The personalized attention and quality of teaching at Shree Samarth Classes is outstanding. I've seen great results."
                  </p>
                  <div className="d-flex align-items-center">
                    <div className="flex-shrink-0">
                      <img
                        src="https://via.placeholder.com/50x50"
                        alt="Student"
                        className="rounded-circle"
                      />
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h6 className="mb-0">Ananya Singh</h6>
                      <small className="text-muted">Class 8 Student</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-5 text-white" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container text-center">
          <h2 className="mb-4">Ready to Start Learning?</h2>
          <p className="lead mb-4">
            Join Shree Samarth Classes today and take the first step towards academic excellence.
          </p>
          <div>
            <Link to="/register" className="btn btn-light btn-lg me-2">
              Register Now
            </Link>
            <Link to="/contact" className="btn btn-outline-light btn-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;