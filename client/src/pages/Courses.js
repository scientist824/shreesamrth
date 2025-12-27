import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import heroBackground from '../assets/images/backgrounds/hero-background.svg';
import axios from 'axios';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedClass, setSelectedClass] = useState('all');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/courses');
        setCourses(res.data);
        setFilteredCourses(res.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch courses. Please try again later.');
        setLoading(false);
        console.error('Error fetching courses:', err);
      }
    };

    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedClass === 'all') {
      setFilteredCourses(courses);
    } else {
      setFilteredCourses(
        courses.filter((course) => course.classLevel === parseInt(selectedClass))
      );
    }
  }, [selectedClass, courses]);

  const handleClassFilter = (e) => {
    setSelectedClass(e.target.value);
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  // Temporary mock data for development (will be replaced by API data)
  const mockCourses = [
    {
      _id: '1',
      title: 'Mathematics',
      classLevel: 10,
      tutorName: 'Amit Sharma',
      fee: 2000,
      schedule: 'Mon, Wed, Fri - 4:00 PM to 5:30 PM',
      description: 'Comprehensive mathematics course for Class 10 students covering algebra, geometry, trigonometry, and statistics.'
    },
    {
      _id: '2',
      title: 'Science',
      classLevel: 10,
      tutorName: 'Priya Desai',
      fee: 2200,
      schedule: 'Tue, Thu, Sat - 4:00 PM to 5:30 PM',
      description: 'Complete science course for Class 10 covering physics, chemistry, and biology with practical demonstrations.'
    },
    {
      _id: '3',
      title: 'English',
      classLevel: 10,
      tutorName: 'Rajesh Kumar',
      fee: 1800,
      schedule: 'Mon, Wed, Fri - 6:00 PM to 7:30 PM',
      description: 'English language and literature course for Class 10 focusing on grammar, comprehension, and writing skills.'
    },
    {
      _id: '4',
      title: 'Mathematics',
      classLevel: 8,
      tutorName: 'Sunil Verma',
      fee: 1800,
      schedule: 'Mon, Wed, Fri - 3:00 PM to 4:30 PM',
      description: 'Mathematics course for Class 8 covering arithmetic, algebra, geometry, and data handling.'
    },
    {
      _id: '5',
      title: 'Science',
      classLevel: 8,
      tutorName: 'Neha Sharma',
      fee: 1900,
      schedule: 'Tue, Thu, Sat - 3:00 PM to 4:30 PM',
      description: 'Science course for Class 8 covering physics, chemistry, and biology with interactive sessions.'
    },
    {
      _id: '6',
      title: 'Mathematics',
      classLevel: 5,
      tutorName: 'Anita Patel',
      fee: 1500,
      schedule: 'Mon, Wed, Fri - 2:00 PM to 3:00 PM',
      description: 'Mathematics course for Class 5 focusing on building strong fundamentals with interactive learning.'
    },
    {
      _id: '7',
      title: 'English',
      classLevel: 5,
      tutorName: 'Vikram Singh',
      fee: 1400,
      schedule: 'Tue, Thu - 2:00 PM to 3:00 PM',
      description: 'English course for Class 5 focusing on reading, writing, grammar, and vocabulary building.'
    },
    {
      _id: '8',
      title: 'EVS',
      classLevel: 5,
      tutorName: 'Meera Desai',
      fee: 1400,
      schedule: 'Tue, Thu - 3:30 PM to 4:30 PM',
      description: 'Environmental Studies for Class 5 with a focus on nature, society, and scientific concepts.'
    },
    {
      _id: '9',
      title: 'Mathematics',
      classLevel: 3,
      tutorName: 'Ravi Kumar',
      fee: 1300,
      schedule: 'Mon, Wed, Fri - 1:00 PM to 2:00 PM',
      description: 'Mathematics course for Class 3 with a focus on building strong number sense and basic operations.'
    },
  ];

  // Use mock data for development
  const displayCourses = filteredCourses.length > 0 ? filteredCourses : 
    (selectedClass === 'all' ? mockCourses : mockCourses.filter(course => course.classLevel === parseInt(selectedClass)));

  return (
    <div>
      {/* Header Section */}
      <div className="text-white py-5" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="row">
            <div className="col-md-8 mx-auto text-center">
              <h1 className="display-4 fw-bold">Our Courses</h1>
              <p className="lead">
                Explore our comprehensive courses designed for students from Class 1 to Class 10
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="py-4 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mx-auto">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title mb-3">Filter Courses</h5>
                  <div className="mb-3">
                    <label htmlFor="classFilter" className="form-label">
                      Select Class Level
                    </label>
                    <select
                      id="classFilter"
                      className="form-select"
                      value={selectedClass}
                      onChange={handleClassFilter}
                    >
                      <option value="all">All Classes</option>
                      {[...Array(10)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Class {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Courses List Section */}
      <div className="py-5">
        <div className="container">
          {displayCourses.length === 0 ? (
            <div className="text-center py-5">
              <h3>No courses found for the selected class.</h3>
              <p>Please select a different class or check back later.</p>
            </div>
          ) : (
            <div className="row g-4">
              {displayCourses.map((course) => (
                <div key={course._id} className="col-md-4">
                  <div className="card h-100 shadow-sm">
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="badge" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>Class {course.classLevel}</span>
                        <span className="text-muted">₹{course.fee}/month</span>
                      </div>
                      <h5 className="card-title">{course.title}</h5>
                      <p className="card-text text-muted mb-1">
                        <strong>Tutor:</strong> {course.tutorName}
                      </p>
                      <p className="card-text text-muted mb-3">
                        <strong>Schedule:</strong> {course.schedule}
                      </p>
                      <p className="card-text">{course.description}</p>
                    </div>
                    <div className="card-footer bg-white border-top-0">
                      <Link
                        to={`/courses/${course._id}`}
                        className="btn btn-outline-primary w-100"
                      >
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

      {/* CTA Section */}
      <div className="py-5" style={{ backgroundImage: `url(${heroBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container text-center text-white">
          <h2 className="mb-4">Can't Find What You're Looking For?</h2>
          <p className="lead mb-4">
            Contact us to inquire about other courses or to get more information
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Courses;