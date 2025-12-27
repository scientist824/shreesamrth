import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-md-8 col-lg-6 mx-auto text-center">
            <div className="mb-4">
              <i className="bi bi-exclamation-triangle-fill text-warning display-1"></i>
            </div>
            <h1 className="display-4 fw-bold mb-3">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="lead text-muted mb-5">
              The page you are looking for might have been removed, had its name changed, 
              or is temporarily unavailable.
            </p>
            <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
              <Link to="/" className="btn btn-primary btn-lg px-4">
                Go to Homepage
              </Link>
              <Link to="/courses" className="btn btn-outline-secondary btn-lg px-4">
                Browse Courses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;