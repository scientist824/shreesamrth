import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import AuthContext from '../context/AuthContext';
import registerImage from '../assets/images/register-image.svg';

const Register = () => {
  const [formData, setFormData] = useState({
    // Basic Information
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: null,
    gender: '',
    classLevel: '',
    schoolName: '',
    
    // Parent/Guardian Information
    parentName: '',
    parentContact: '',
    parentEmail: '',
    
    // Address Information
    address: {
      street: '',
      city: '',
      state: '',
      pincode: ''
    },
    
    // Emergency Contact
    emergencyContact: {
      name: '',
      relationship: '',
      phone: ''
    },
    
    // Additional Information
    studentPhoto: null,
    notes: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [photoPreview, setPhotoPreview] = useState(null);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const { 
    name, email, password, confirmPassword, dateOfBirth, gender, classLevel, schoolName,
    parentName, parentContact, parentEmail, address, emergencyContact, studentPhoto, notes
  } = formData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing again
    if (error) setError(null);
  };

  const handleDateChange = (date) => {
    setFormData(prev => ({ ...prev, dateOfBirth: date }));
    if (error) setError(null);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setError('Please upload a valid image file (JPEG, JPG, or PNG)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }
      
      setFormData(prev => ({ ...prev, studentPhoto: file }));
      setPhotoPreview(URL.createObjectURL(file));
      if (error) setError(null);
    }
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        if (!name || !email || !password || !confirmPassword || !dateOfBirth || !gender || !classLevel || !schoolName) {
          setError('Please fill in all required fields in this section');
          return false;
        }
        if (password !== confirmPassword) {
          setError('Passwords do not match');
          return false;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters long');
          return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          setError('Please enter a valid email address');
          return false;
        }
        break;
      case 2:
        if (!parentName || !parentContact || !parentEmail) {
          setError('Please fill in all parent/guardian information');
          return false;
        }
        const parentEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!parentEmailRegex.test(parentEmail)) {
          setError('Please enter a valid parent/guardian email address');
          return false;
        }
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(parentContact)) {
          setError('Please enter a valid contact number');
          return false;
        }
        break;
      case 3:
        if (!address.street || !address.city || !address.state || !address.pincode) {
          setError('Please fill in complete address information');
          return false;
        }
        const pincodeRegex = /^[0-9]{6}$/;
        if (!pincodeRegex.test(address.pincode)) {
          setError('Please enter a valid 6-digit pincode');
          return false;
        }
        break;
      case 4:
        if (!emergencyContact.name || !emergencyContact.relationship || !emergencyContact.phone) {
          setError('Please fill in complete emergency contact information');
          return false;
        }
        const emergencyPhoneRegex = /^[0-9+\-\s()]+$/;
        if (!emergencyPhoneRegex.test(emergencyContact.phone)) {
          setError('Please enter a valid emergency contact number');
          return false;
        }
        break;
      default:
        return true;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
      setError(null);
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep(currentStep)) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      // Convert date to ISO string for backend
      const registrationData = {
        ...formData,
        dateOfBirth: dateOfBirth ? dateOfBirth.toISOString() : null
      };
      
      await register(registrationData);
      navigate('/');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="d-flex align-items-center">
            <div className={`rounded-circle d-flex align-items-center justify-content-center ${
              currentStep >= step ? 'bg-primary text-white' : 'bg-light text-muted'
            }`} style={{ width: '40px', height: '40px' }}>
              {step}
            </div>
            {step < 4 && (
              <div className={`mx-2 ${currentStep > step ? 'text-primary' : 'text-muted'}`}>
                <i className="fas fa-chevron-right"></i>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="text-center mt-2">
        <small className="text-muted">
          Step {currentStep} of 4: {
            currentStep === 1 ? 'Basic Information' :
            currentStep === 2 ? 'Parent/Guardian Details' :
            currentStep === 3 ? 'Address Information' :
            'Emergency Contact'
          }
        </small>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div>
      <h4 className="mb-3">Basic Information</h4>
      
      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="name" className="form-label">Full Name *</label>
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
        
        <div className="col-md-6 mb-3">
          <label htmlFor="email" className="form-label">Email Address *</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="dateOfBirth" className="form-label">Date of Birth *</label>
          <DatePicker
            selected={dateOfBirth}
            onChange={handleDateChange}
            className="form-control"
            placeholderText="Select date of birth"
            dateFormat="dd/MM/yyyy"
            maxDate={new Date()}
            showYearDropdown
            scrollableYearDropdown
            yearDropdownItemNumber={15}
            required
          />
        </div>
        
        <div className="col-md-6 mb-3">
          <label htmlFor="gender" className="form-label">Gender *</label>
          <select
            className="form-select"
            id="gender"
            name="gender"
            value={gender}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="classLevel" className="form-label">Class/Standard *</label>
          <select
            className="form-select"
            id="classLevel"
            name="classLevel"
            value={classLevel}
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
        
        <div className="col-md-6 mb-3">
          <label htmlFor="schoolName" className="form-label">School Name *</label>
          <input
            type="text"
            className="form-control"
            id="schoolName"
            name="schoolName"
            value={schoolName}
            onChange={handleChange}
            placeholder="Enter your school name"
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="password" className="form-label">Password *</label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={password}
            onChange={handleChange}
            placeholder="Create a password"
            required
          />
          <div className="form-text">Password must be at least 6 characters long</div>
        </div>
        
        <div className="col-md-6 mb-3">
          <label htmlFor="confirmPassword" className="form-label">Confirm Password *</label>
          <input
            type="password"
            className="form-control"
            id="confirmPassword"
            name="confirmPassword"
            value={confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            required
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div>
      <h4 className="mb-3">Parent/Guardian Information</h4>
      
      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="parentName" className="form-label">Parent/Guardian Name *</label>
          <input
            type="text"
            className="form-control"
            id="parentName"
            name="parentName"
            value={parentName}
            onChange={handleChange}
            placeholder="Enter parent/guardian name"
            required
          />
        </div>
        
        <div className="col-md-6 mb-3">
          <label htmlFor="parentContact" className="form-label">Contact Number *</label>
          <input
            type="tel"
            className="form-control"
            id="parentContact"
            name="parentContact"
            value={parentContact}
            onChange={handleChange}
            placeholder="Enter contact number"
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="parentEmail" className="form-label">Email Address *</label>
        <input
          type="email"
          className="form-control"
          id="parentEmail"
          name="parentEmail"
          value={parentEmail}
          onChange={handleChange}
          placeholder="Enter parent/guardian email"
          required
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div>
      <h4 className="mb-3">Address Information</h4>
      
      <div className="mb-3">
        <label htmlFor="address.street" className="form-label">Street Address *</label>
        <input
          type="text"
          className="form-control"
          id="address.street"
          name="address.street"
          value={address.street}
          onChange={handleChange}
          placeholder="Enter street address"
          required
        />
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <label htmlFor="address.city" className="form-label">City *</label>
          <input
            type="text"
            className="form-control"
            id="address.city"
            name="address.city"
            value={address.city}
            onChange={handleChange}
            placeholder="Enter city"
            required
          />
        </div>
        
        <div className="col-md-4 mb-3">
          <label htmlFor="address.state" className="form-label">State *</label>
          <input
            type="text"
            className="form-control"
            id="address.state"
            name="address.state"
            value={address.state}
            onChange={handleChange}
            placeholder="Enter state"
            required
          />
        </div>
        
        <div className="col-md-4 mb-3">
          <label htmlFor="address.pincode" className="form-label">Pincode *</label>
          <input
            type="text"
            className="form-control"
            id="address.pincode"
            name="address.pincode"
            value={address.pincode}
            onChange={handleChange}
            placeholder="Enter 6-digit pincode"
            maxLength="6"
            required
          />
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div>
      <h4 className="mb-3">Emergency Contact & Additional Information</h4>
      
      <div className="row">
        <div className="col-md-4 mb-3">
          <label htmlFor="emergencyContact.name" className="form-label">Emergency Contact Name *</label>
          <input
            type="text"
            className="form-control"
            id="emergencyContact.name"
            name="emergencyContact.name"
            value={emergencyContact.name}
            onChange={handleChange}
            placeholder="Enter emergency contact name"
            required
          />
        </div>
        
        <div className="col-md-4 mb-3">
          <label htmlFor="emergencyContact.relationship" className="form-label">Relationship *</label>
          <input
            type="text"
            className="form-control"
            id="emergencyContact.relationship"
            name="emergencyContact.relationship"
            value={emergencyContact.relationship}
            onChange={handleChange}
            placeholder="e.g., Father, Mother, Uncle"
            required
          />
        </div>
        
        <div className="col-md-4 mb-3">
          <label htmlFor="emergencyContact.phone" className="form-label">Phone Number *</label>
          <input
            type="tel"
            className="form-control"
            id="emergencyContact.phone"
            name="emergencyContact.phone"
            value={emergencyContact.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="studentPhoto" className="form-label">Student Photo</label>
          <input
            type="file"
            className="form-control"
            id="studentPhoto"
            name="studentPhoto"
            onChange={handlePhotoChange}
            accept="image/jpeg,image/jpg,image/png"
          />
          <div className="form-text">Upload a recent photo (JPEG, JPG, or PNG, max 5MB)</div>
          {photoPreview && (
            <div className="mt-2">
              <img src={photoPreview} alt="Preview" className="img-thumbnail" style={{ maxWidth: '150px' }} />
            </div>
          )}
        </div>
        
        <div className="col-md-6 mb-3">
          <label htmlFor="notes" className="form-label">Notes/Remarks</label>
          <textarea
            className="form-control"
            id="notes"
            name="notes"
            value={notes}
            onChange={handleChange}
            placeholder="Any additional information or special requirements"
            rows="4"
            maxLength="1000"
          />
          <div className="form-text">{notes.length}/1000 characters</div>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  return (
    <div className="py-5 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 d-none d-md-block">
            <div className="h-100 d-flex align-items-center justify-content-center">
              <img src={registerImage} alt="Registration" className="img-fluid" style={{ maxHeight: '80vh' }} />
            </div>
          </div>
          <div className="col-md-6">
            <div className="card border-0 shadow-sm" style={{ borderRadius: '20px', overflow: 'hidden' }}>
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-1">Student Registration</h2>
                  <p className="text-muted">Join Shree Samarth Classes today</p>
                </div>
                
                {renderStepIndicator()}
                
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  {renderCurrentStep()}
                  
                  <div className="d-flex justify-content-between mt-4">
                    {currentStep > 1 && (
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={prevStep}
                      >
                        <i className="fas fa-arrow-left me-2"></i>
                        Previous
                      </button>
                    )}
                    
                    {currentStep < 4 ? (
                      <button
                        type="button"
                        className="btn btn-primary ms-auto"
                        onClick={nextStep}
                      >
                        Next
                        <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="btn login-btn btn-lg ms-auto"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Registering...
                          </>
                        ) : (
                          'Complete Registration'
                        )}
                      </button>
                    )}
                  </div>
                </form>
                
                <div className="text-center mt-4">
                  <p className="mb-0">
                    Already have an account? <Link to="/login" className="text-primary fw-bold">Log In</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;