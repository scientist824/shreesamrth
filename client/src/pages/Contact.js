import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const { name, email, subject, message } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    if (!name || !email || !subject || !message) {
      setError('Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      await axios.post('/api/contact', formData);
      
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setLoading(false);
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
      setLoading(false);
      console.error('Error submitting contact form:', err);
    }
  };

  return (
    <div>
      {/* Header Section */}
      <div className="bg-primary text-white py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-8 mx-auto text-center">
              <h1 className="display-4 fw-bold">Contact Us</h1>
              <p className="lead">
                Have questions? We're here to help. Reach out to us using the form below.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form and Info Section */}
      <div className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h3 className="card-title mb-4">Send Us a Message</h3>
                  
                  {success && (
                    <div className="alert alert-success" role="alert">
                      Your message has been sent successfully! We'll get back to you soon.
                    </div>
                  )}
                  
                  {error && (
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  )}
                  
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">Your Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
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
                        value={email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        id="subject"
                        name="subject"
                        value={subject}
                        onChange={handleChange}
                        placeholder="What is this regarding?"
                        required
                      />
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="message" className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        id="message"
                        name="message"
                        value={message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Type your message here..."
                        required
                      ></textarea>
                    </div>
                    
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
            
            <div className="col-lg-5">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body p-4">
                  <h3 className="card-title mb-4">Contact Information</h3>
                  
                  <div className="d-flex mb-4">
                    <div className="flex-shrink-0">
                      <div className="bg-primary text-white rounded-circle p-3">
                        <i className="bi bi-geo-alt-fill fs-4"></i>
                      </div>
                    </div>
                    <div className="ms-3">
                      <h5>Our Location</h5>
                      <p className="text-muted mb-0">
                        123 Education Street, Knowledge Park,<br />
                        Mumbai, Maharashtra 400001
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex mb-4">
                    <div className="flex-shrink-0">
                      <div className="bg-primary text-white rounded-circle p-3">
                        <i className="bi bi-telephone-fill fs-4"></i>
                      </div>
                    </div>
                    <div className="ms-3">
                      <h5>Phone Number</h5>
                      <p className="text-muted mb-0">
                        +91 98765 43210<br />
                        +91 12345 67890
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex mb-4">
                    <div className="flex-shrink-0">
                      <div className="bg-primary text-white rounded-circle p-3">
                        <i className="bi bi-envelope-fill fs-4"></i>
                      </div>
                    </div>
                    <div className="ms-3">
                      <h5>Email Address</h5>
                      <p className="text-muted mb-0">
                        info@shreesamarth.edu<br />
                        admissions@shreesamarth.edu
                      </p>
                    </div>
                  </div>
                  
                  <div className="d-flex">
                    <div className="flex-shrink-0">
                      <div className="bg-primary text-white rounded-circle p-3">
                        <i className="bi bi-clock-fill fs-4"></i>
                      </div>
                    </div>
                    <div className="ms-3">
                      <h5>Office Hours</h5>
                      <p className="text-muted mb-0">
                        Monday - Saturday: 9:00 AM - 7:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h3 className="card-title mb-4">Connect With Us</h3>
                  <p className="text-muted mb-4">
                    Follow us on social media to stay updated with our latest news, events, and educational resources.
                  </p>
                  <div className="d-flex gap-3">
                    <a href="#" className="btn btn-outline-primary rounded-circle p-2">
                      <i className="bi bi-facebook fs-5"></i>
                    </a>
                    <a href="#" className="btn btn-outline-primary rounded-circle p-2">
                      <i className="bi bi-twitter fs-5"></i>
                    </a>
                    <a href="#" className="btn btn-outline-primary rounded-circle p-2">
                      <i className="bi bi-instagram fs-5"></i>
                    </a>
                    <a href="#" className="btn btn-outline-primary rounded-circle p-2">
                      <i className="bi bi-youtube fs-5"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <h3 className="text-center mb-4">Find Us on the Map</h3>
              <div className="ratio ratio-21x9">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1651982316279!5m2!1sen!2sin" 
                  className="border-0 shadow-sm rounded" 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-8 mx-auto text-center mb-5">
              <h2 className="mb-3">Frequently Asked Questions</h2>
              <p className="text-muted">
                Find answers to common questions about our tuition classes and services
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="accordion" id="contactFAQ">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingOne">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                      What are your tuition fees?
                    </button>
                  </h2>
                  <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      Our tuition fees vary depending on the class level and subject. Generally, fees range from ₹1,300 to ₹2,200 per month. For detailed information about specific course fees, please visit our Courses page or contact our admissions office.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingTwo">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                      How can I enroll my child in your tuition classes?
                    </button>
                  </h2>
                  <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      To enroll your child, you can register through our website by visiting the Register page, or you can visit our center in person. You'll need to provide basic information such as your child's name, age, current school, class level, and the subjects they need assistance with.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingThree">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                      Do you offer trial classes?
                    </button>
                  </h2>
                  <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      Yes, we offer one free trial class for new students. This allows both the student and parents to experience our teaching methodology and determine if our tuition center is the right fit for their educational needs.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFour">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                      What is your batch size?
                    </button>
                  </h2>
                  <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      We maintain small batch sizes of 10-15 students per class to ensure personalized attention for each student. This allows our tutors to address individual learning needs and provide targeted support where needed.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFive">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                      Do you provide study materials?
                    </button>
                  </h2>
                  <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#contactFAQ">
                    <div className="accordion-body">
                      Yes, we provide comprehensive study materials, practice worksheets, and test papers as part of our tuition package. These materials are designed to complement the school curriculum and provide additional practice for better understanding and retention.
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

export default Contact;