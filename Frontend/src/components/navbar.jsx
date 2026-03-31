
import React, { useState } from 'react';
import { Home, FileText, Info, Mail, Menu, X, User } from 'lucide-react';
import './navbar.css';

const Navbar = ({ 
  currentPage, 
  setCurrentPage, 
  mobileMenuOpen, 
  setMobileMenuOpen,
  showProfile,
  setShowProfile,
  farmerProfile,
  setFarmerProfile
}) => {
  const [validationErrors, setValidationErrors] = useState({});

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'schemes', label: 'Schemes', icon: FileText },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  // Validation functions
  const validateName = (name) => {
    if (!name || name.trim().length < 3) {
      return 'Name must be at least 3 characters';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return 'Name can only contain letters and spaces';
    }
    return null;
  };

  const validatePhone = (phone) => {
    if (!phone) return null; // Phone is optional
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return 'Phone must be 10 digits starting with 6, 7, 8, or 9';
    }
    return null;
  };

  const validateEmail = (email) => {
    if (!email) return null; // Email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address';
    }
    return null;
  };

  const validateLandSize = (landSize) => {
    const size = Number(landSize);
    if (!landSize || isNaN(size) || size <= 0) {
      return 'Land size must be greater than 0';
    }
    if (size > 10000) {
      return 'Land size seems too large. Please verify.';
    }
    return null;
  };

  const validateProfile = () => {
    const errors = {};

    const nameError = validateName(farmerProfile.name);
    if (nameError) errors.name = nameError;

    if (!farmerProfile.state) {
      errors.state = 'State is required';
    }

    const landError = validateLandSize(farmerProfile.landSize);
    if (landError) errors.landSize = landError;

    if (!farmerProfile.cropType) {
      errors.cropType = 'Crop type is required';
    }

    const phoneError = validatePhone(farmerProfile.phone);
    if (phoneError) errors.phone = phoneError;

    const emailError = validateEmail(farmerProfile.email);
    if (emailError) errors.email = emailError;

    return errors;
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const errors = validateProfile();
    setValidationErrors(errors);

    if (Object.keys(errors).length > 0) {
      alert('Please fix the validation errors before saving.');
      return;
    }

    try {
      // Call backend API to save profile
      const response = await fetch('http://localhost:8084/api/farmer/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: farmerProfile.name.trim(),
          state: farmerProfile.state,
          landSize: parseFloat(farmerProfile.landSize),
          cropType: farmerProfile.cropType,
          phone: farmerProfile.phone || null,
          email: farmerProfile.email || null
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.success) {
        localStorage.setItem('profileId', data.id);
        setShowProfile(false);
        setValidationErrors({});
        alert('Profile saved successfully! Visit Schemes page to see personalized recommendations.');
      } else {
        alert('Error saving profile: ' + data.message);
      }
      
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Failed to save profile to database. Data saved locally only.');
      setShowProfile(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFarmerProfile({
      ...farmerProfile,
      [name]: value
    });

    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors({
        ...validationErrors,
        [name]: null
      });
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 10) {
      setFarmerProfile({
        ...farmerProfile,
        phone: value
      });
      if (validationErrors.phone) {
        setValidationErrors({
          ...validationErrors,
          phone: null
        });
      }
    }
  };

  const handleLandSizeChange = (e) => {
    const value = e.target.value;
    // Allow positive numbers with decimals
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setFarmerProfile({
        ...farmerProfile,
        landSize: value
      });
      if (validationErrors.landSize) {
        setValidationErrors({
          ...validationErrors,
          landSize: null
        });
      }
    }
  };

  const isProfileComplete = 
    farmerProfile.name?.trim() && 
    farmerProfile.state && 
    farmerProfile.landSize && 
    Number(farmerProfile.landSize) > 0 &&
    farmerProfile.cropType &&
    Object.keys(validateProfile()).length === 0;

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-content">
            {/* Logo */}
            <div className="navbar-logo" onClick={() => setCurrentPage('home')}>
              <span className="logo-icon">🌾</span>
              <span className="logo-text">Agrosphere</span>
            </div>

            {/* Desktop Navigation */}
            <div className="navbar-links">
              {navItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Profile Icon with status indicator */}
            <div className="navbar-actions">
              <button 
                className={`profile-icon ${isProfileComplete ? 'profile-complete' : 'profile-incomplete'}`}
                onClick={() => setShowProfile(!showProfile)}
                title={isProfileComplete ? 'Farmer Profile (Complete)' : 'Farmer Profile (Incomplete)'}
              >
                <User size={20} />
                {!isProfileComplete && <span className="profile-dot"></span>}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-content">
              {navItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Profile Modal */}
      {showProfile && (
        <div className="profile-modal-overlay" onClick={() => setShowProfile(false)}>
          <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
            <div className="profile-modal-header">
              <h2>Farmer Profile</h2>
              <button onClick={() => setShowProfile(false)} className="close-btn">
                <X size={24} />
              </button>
            </div>
            <div className="profile-modal-body">
              <div className="profile-avatar">
                <User size={48} />
              </div>
              
              {!isProfileComplete && (
                <div className="profile-warning">
                  <span>⚠️</span>
                  <p>Complete all required fields with valid data to get personalized scheme recommendations</p>
                </div>
              )}

              {/* Required Fields */}
              <div className="form-section">
                <h3>Required Information</h3>
                
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={farmerProfile.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={validationErrors.name ? 'error-input' : ''}
                  />
                  {validationErrors.name && (
                    <span className="error-text">{validationErrors.name}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>State *</label>
                  <select
                    name="state"
                    value={farmerProfile.state}
                    onChange={handleInputChange}
                    className={validationErrors.state ? 'error-input' : ''}
                  >
                    <option value="">Select State</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                    <option value="Assam">Assam</option>
                    <option value="Bihar">Bihar</option>
                    <option value="Chhattisgarh">Chhattisgarh</option>
                    <option value="Goa">Goa</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Himachal Pradesh">Himachal Pradesh</option>
                    <option value="Jharkhand">Jharkhand</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Manipur">Manipur</option>
                    <option value="Meghalaya">Meghalaya</option>
                    <option value="Mizoram">Mizoram</option>
                    <option value="Nagaland">Nagaland</option>
                    <option value="Odisha">Odisha</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Sikkim">Sikkim</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Tripura">Tripura</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Uttarakhand">Uttarakhand</option>
                    <option value="West Bengal">West Bengal</option>
                  </select>
                  {validationErrors.state && (
                    <span className="error-text">{validationErrors.state}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Land Size (acres) *</label>
                  <input
                    type="text"
                    name="landSize"
                    value={farmerProfile.landSize}
                    onChange={handleLandSizeChange}
                    placeholder="Enter land size (e.g., 5.5)"
                    className={validationErrors.landSize ? 'error-input' : ''}
                  />
                  {validationErrors.landSize && (
                    <span className="error-text">{validationErrors.landSize}</span>
                  )}
                  <span className="help-text">Enter positive numbers only (decimals allowed)</span>
                </div>

                <div className="form-group">
                  <label>Crop Type *</label>
                  <select
                    name="cropType"
                    value={farmerProfile.cropType}
                    onChange={handleInputChange}
                    className={validationErrors.cropType ? 'error-input' : ''}
                  >
                    <option value="">Select Crop Type</option>
                    <option value="Rice">Rice</option>
                    <option value="Wheat">Wheat</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Sugarcane">Sugarcane</option>
                    <option value="Maize">Maize</option>
                    <option value="Pulses">Pulses</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Oilseeds">Oilseeds</option>
                    <option value="Tea">Tea</option>
                    <option value="Coffee">Coffee</option>
                    <option value="Spices">Spices</option>
                    <option value="Other">Other</option>
                  </select>
                  {validationErrors.cropType && (
                    <span className="error-text">{validationErrors.cropType}</span>
                  )}
                </div>
              </div>

              {/* Optional Fields */}
              <div className="form-section optional">
                <h3>Optional Information</h3>
                
                <div className="form-group">
                  <label>Phone Number (10 digits)</label>
                  <input
                    type="tel"
                    name="phone"
                    value={farmerProfile.phone}
                    onChange={handlePhoneChange}
                    placeholder="Enter 10-digit mobile number"
                    maxLength="10"
                    className={validationErrors.phone ? 'error-input' : ''}
                  />
                  {validationErrors.phone && (
                    <span className="error-text">{validationErrors.phone}</span>
                  )}
                  <span className="help-text">Must start with 6, 7, 8, or 9</span>
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={farmerProfile.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className={validationErrors.email ? 'error-input' : ''}
                  />
                  {validationErrors.email && (
                    <span className="error-text">{validationErrors.email}</span>
                  )}
                </div>
              </div>

              <button onClick={handleProfileUpdate} className="save-profile-btn">
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;