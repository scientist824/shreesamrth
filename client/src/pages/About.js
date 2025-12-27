import React from 'react';
import { Link } from 'react-router-dom';
import heroBackground from '../assets/images/backgrounds/hero-background.svg';

const About = () => {
  return (
    <div>
      {/* Header Section */}
      <div className="text-white py-5" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-8 mx-auto text-center">
              <h1 className="display-4 fw-bold">About Us</h1>
              <p className="lead">
                Learn more about Shree Samarth Classes and our commitment to educational excellence
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src="https://via.placeholder.com/600x400?text=Our+Story"
                alt="Our Story"
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-md-6">
              <h2 className="mb-4">Our Story</h2>
              <p>
                Shree Samarth Classes was founded in 2010 with a vision to provide quality education to students from Class 1 to Class 10. What started as a small tutoring center has now grown into a trusted educational institution.
              </p>
              <p>
                Our founder, Mr. Rajesh Patil, a passionate educator with over 20 years of teaching experience, established Shree Samarth Classes with the belief that every child deserves access to quality education that nurtures their potential.
              </p>
              <p>
                Over the years, we have helped thousands of students achieve academic excellence and build a strong foundation for their future educational endeavors.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title mb-4">Our Mission</h3>
                  <p className="card-text">
                    To provide comprehensive, high-quality education that empowers students to excel academically and develop critical thinking skills. We strive to create a supportive learning environment that fosters intellectual curiosity, personal growth, and a love for learning.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <h3 className="card-title mb-4">Our Vision</h3>
                  <p className="card-text">
                    To be recognized as a leading educational institution that transforms students into confident, knowledgeable, and responsible individuals. We aim to set new standards in education by combining traditional teaching methods with innovative approaches to learning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Team Section */}
      <div className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Expert Teachers</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src="https://via.placeholder.com/300x300?text=Teacher"
                  alt="Teacher"
                  className="card-img-top"
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Amit Sharma</h5>
                  <p className="text-muted">Mathematics Teacher</p>
                  <p className="card-text">
                    M.Sc. in Mathematics with 15 years of teaching experience. Specializes in making complex mathematical concepts easy to understand.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src="https://via.placeholder.com/300x300?text=Teacher"
                  alt="Teacher"
                  className="card-img-top"
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Priya Desai</h5>
                  <p className="text-muted">Science Teacher</p>
                  <p className="card-text">
                    M.Sc. in Physics with 12 years of teaching experience. Known for her interactive teaching methods and practical demonstrations.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <img
                  src="https://via.placeholder.com/300x300?text=Teacher"
                  alt="Teacher"
                  className="card-img-top"
                />
                <div className="card-body text-center">
                  <h5 className="card-title">Rajesh Kumar</h5>
                  <p className="text-muted">English Teacher</p>
                  <p className="card-text">
                    M.A. in English Literature with 10 years of teaching experience. Passionate about developing strong language and communication skills in students.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Approach Section */}
      <div className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Our Teaching Approach</h2>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-person-check fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Personalized Learning</h5>
                  <p className="card-text">
                    We recognize that each student has unique learning needs and adapt our teaching methods accordingly.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-book fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Comprehensive Curriculum</h5>
                  <p className="card-text">
                    Our curriculum is designed to cover all aspects of the subject while aligning with board requirements.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-clipboard-check fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Regular Assessment</h5>
                  <p className="card-text">
                    We conduct regular tests and assessments to track progress and identify areas for improvement.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <i className="bi bi-people fs-1 text-primary"></i>
                  </div>
                  <h5 className="card-title">Parent Involvement</h5>
                  <p className="card-text">
                    We believe in regular communication with parents to ensure collaborative support for students.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-5 text-white" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container text-center">
          <h2 className="mb-4">Join Our Learning Community</h2>
          <p className="lead mb-4">
            Experience the difference of quality education at Shree Samarth Classes
          </p>
          <div>
            <Link to="/contact" className="btn btn-light btn-lg me-2">
              Contact Us
            </Link>
            <Link to="/courses" className="btn btn-outline-light btn-lg">
              View Courses
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;