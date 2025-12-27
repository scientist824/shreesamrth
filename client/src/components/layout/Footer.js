import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3 mb-md-0">
            <h5>Shree Samarth Classes</h5>
            <p className="text-muted text-white">
              Providing quality education for students from Class 1 to Class 10.
            </p>
          </div>
          <div className="col-md-4 mb-3 mb-md-0">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link className="text-decoration-none text-muted" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted" to="/courses">
                  Courses
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-muted" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contact Us</h5>
            <address className="text-muted">
              <p>123 Education Street</p>
              <p>Mumbai, Maharashtra</p>
              <p>Email: info@shreesmarth.com</p>
              <p>Phone: +91 9876543210</p>
            </address>
          </div>
        </div>
        <hr className="my-2" />
        <div className="text-center">
          <p className="mb-0 text-muted">
            &copy; {new Date().getFullYear()} Shree Samarth Classes. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;