import React, { useState } from "react";
import { Home, FileText, Info, Mail, Menu, X, User } from "lucide-react";
import "./navbar.css";

const pmTranslations = {
  EN: {
    modalTitle: "Farmer Profile",
    warning: "Complete all required fields with valid data to get personalized scheme recommendations",
    requiredInfo: "Required Information",
    fullName: "Full Name *",
    fullNamePlaceholder: "Enter your full name",
    state: "State *",
    selectState: "Select State",
    landSize: "Land Size (acres) *",
    landSizePlaceholder: "Enter land size (e.g., 5.5)",
    landSizeHelp: "Enter positive numbers only (decimals allowed)",
    cropType: "Crop Type *",
    selectCrop: "Select Crop Type",
    optionalInfo: "Optional Information",
    phone: "Phone Number (10 digits)",
    phonePlaceholder: "Enter 10-digit mobile number",
    phoneHelp: "Must start with 6, 7, 8, or 9",
    email: "Email Address",
    emailPlaceholder: "your.email@example.com",
    saveProfile: "Save Profile",
    crops: {
      Rice: "Rice",
      Wheat: "Wheat",
      Cotton: "Cotton",
      Sugarcane: "Sugarcane",
      Maize: "Maize",
      Pulses: "Pulses",
      Vegetables: "Vegetables",
      Fruits: "Fruits",
      Oilseeds: "Oilseeds",
      Tea: "Tea",
      Coffee: "Coffee",
      Spices: "Spices",
      Other: "Other"
    }
  },
  MR: {
    modalTitle: "शेतकरी प्रोफाइल",
    warning: "वैयक्तिकृत योजनांच्या शिफारसी मिळवण्यासाठी सर्व आवश्यक माहिती अचूक भरा",
    requiredInfo: "आवश्यक माहिती",
    fullName: "पूर्ण नाव *",
    fullNamePlaceholder: "तुमचे पूर्ण नाव प्रविष्ट करा",
    state: "राज्य *",
    selectState: "राज्य निवडा",
    landSize: "जमिनीचा आकार (एकर) *",
    landSizePlaceholder: "जमिनीचा आकार टाका (उदा. ५.५)",
    landSizeHelp: "फक्त सकारात्मक संख्या टाका (दशांश चालतील)",
    cropType: "पिकाचा प्रकार *",
    selectCrop: "पिकाचा प्रकार निवडा",
    optionalInfo: "पर्यायी माहिती",
    phone: "मोबाईल क्रमांक (१० अंकी)",
    phonePlaceholder: "१०-अंकी मोबाईल नंबर टाका",
    phoneHelp: "क्रमांक ६, ७, ८ किंवा ९ ने सुरू झाला पाहिजे",
    email: "ईमेल पत्ता",
    emailPlaceholder: "your.email@example.com",
    saveProfile: "प्रोफाइल जतन करा",
    crops: {
      Rice: "तांदूळ/भात (Rice)",
      Wheat: "गहू (Wheat)",
      Cotton: "कापूस (Cotton)",
      Sugarcane: "ऊस (Sugarcane)",
      Maize: "मका (Maize)",
      Pulses: "डाळी/कडधान्ये (Pulses)",
      Vegetables: "भाज्या (Vegetables)",
      Fruits: "फळे (Fruits)",
      Oilseeds: "तेलबिया (Oilseeds)",
      Tea: "चहा (Tea)",
      Coffee: "कॉफी (Coffee)",
      Spices: "मसाले (Spices)",
      Other: "इतर (Other)"
    }
  }
};

const Navbar = ({
  currentPage,
  setCurrentPage,
  mobileMenuOpen,
  setMobileMenuOpen,
  showProfile,
  setShowProfile,
  farmerProfile,
  setFarmerProfile,
  authUser,
  onLogout,
  language = 'EN',
  setLanguage,
}) => {
  const [validationErrors, setValidationErrors] = useState({});

  const navItems = [
    { id: "home", label: language === "EN" ? "Home" : "मुख्यपृष्ठ", icon: Home },
    { id: "schemes", label: language === "EN" ? "Schemes" : "सरकारी योजना", icon: FileText },
    { id: "about", label: language === "EN" ? "About" : "माहिती", icon: Info },
    { id: "contact", label: language === "EN" ? "Contact" : "संपर्क", icon: Mail },
  ];

  // Validation functions
  const validateName = (name) => {
    if (!name || name.trim().length < 3) {
      return "Name must be at least 3 characters";
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
      return "Name can only contain letters and spaces";
    }
    return null;
  };

  const validatePhone = (phone) => {
    if (!phone) return null; // Phone is optional
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return "Phone must be 10 digits starting with 6, 7, 8, or 9";
    }
    return null;
  };

  const validateEmail = (email) => {
    if (!email) return null; // Email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    return null;
  };

  const validateLandSize = (landSize) => {
    const size = Number(landSize);
    if (!landSize || isNaN(size) || size <= 0) {
      return "Land size must be greater than 0";
    }
    if (size > 10000) {
      return "Land size seems too large. Please verify.";
    }
    return null;
  };

  const validateProfile = () => {
    const errors = {};

    const nameError = validateName(farmerProfile.name);
    if (nameError) errors.name = nameError;

    if (!farmerProfile.state) {
      errors.state = "State is required";
    }

    const landError = validateLandSize(farmerProfile.landSize);
    if (landError) errors.landSize = landError;

    if (!farmerProfile.cropType) {
      errors.cropType = "Crop type is required";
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
      alert("Please fix the validation errors before saving.");
      return;
    }

    try {
      // Call backend API to save profile
      const response = await fetch("http://localhost:8084/api/farmer/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: farmerProfile.name.trim(),
          state: farmerProfile.state,
          landSize: parseFloat(farmerProfile.landSize),
          cropType: farmerProfile.cropType,
          phone: farmerProfile.phone || null,
          email: farmerProfile.email || null,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("profileId", data.id);
        setShowProfile(false);
        setValidationErrors({});
        alert(
          "Profile saved successfully! Visit Schemes page to see personalized recommendations.",
        );
        setCurrentPage("schemes");
      } else {
        alert("Error saving profile: " + data.message);
      }
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Already exist in database. Now data saved locally.");
      setShowProfile(false);
      setCurrentPage("schemes");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFarmerProfile({
      ...farmerProfile,
      [name]: value,
    });

    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors({
        ...validationErrors,
        [name]: null,
      });
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
    if (value.length <= 10) {
      setFarmerProfile({
        ...farmerProfile,
        phone: value,
      });
      if (validationErrors.phone) {
        setValidationErrors({
          ...validationErrors,
          phone: null,
        });
      }
    }
  };

  const handleLandSizeChange = (e) => {
    const value = e.target.value;
    // Allow positive numbers with decimals
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setFarmerProfile({
        ...farmerProfile,
        landSize: value,
      });
      if (validationErrors.landSize) {
        setValidationErrors({
          ...validationErrors,
          landSize: null,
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
            <div className="navbar-logo" onClick={() => setCurrentPage("home")}>
              <span className="logo-icon">🌾</span>
              <span className="logo-text">Agrosphere</span>
            </div>

            {/* Desktop Navigation */}
            <div className="navbar-links">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`nav-link ${currentPage === item.id ? "active" : ""}`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Profile Icon with status indicator */}
            <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              {/* Language Toggle Button */}
              <button
                onClick={() => setLanguage(language === 'EN' ? 'MR' : 'EN')}
                className="lang-toggle-btn"
                style={{
                  background: 'none',
                  border: '2px solid #2ecc71',
                  color: '#27ae60',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit'
                }}
              >
                {language === 'EN' ? 'मराठी' : 'English'}
              </button>

              <button
                className={`profile-icon ${isProfileComplete ? "profile-complete" : "profile-incomplete"}`}
                onClick={() => setCurrentPage('profile')}
                title={
                  isProfileComplete
                    ? "Farmer Profile (Complete)"
                    : "Farmer Profile (Incomplete)"
                }
                style={{ position: 'relative' }}
              >
                <User size={20} />
                {!isProfileComplete && <span className="profile-dot"></span>}
              </button>

              {authUser && (
                <div className="navbar-user-section" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span 
                    onClick={() => setCurrentPage('profile')}
                    style={{ fontSize: '0.9rem', color: '#333', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}
                    title={language === 'EN' ? "Go to Profile" : "प्रोफाइलवर जा"}
                  >
                    👤 {authUser.name.split(' ')[0]}
                  </span>
                  <button 
                    onClick={onLogout} 
                    className="logout-btn"
                    style={{
                      background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '0.4rem 0.8rem',
                      borderRadius: '6px',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      boxShadow: '0 2px 4px rgba(231, 76, 60, 0.2)',
                      transition: 'all 0.2s ease',
                      fontFamily: 'inherit'
                    }}
                  >
                    {language === 'EN' ? 'Logout' : 'बाहेर पडा'}
                  </button>
                </div>
              )}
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
          <div className="mobile-menu" style={{ position: 'absolute', top: '64px', left: 0, right: 0, backgroundColor: 'white', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', zIndex: 999 }}>
            <div className="mobile-menu-content">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`mobile-nav-link ${currentPage === item.id ? "active" : ""}`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div style={{ borderTop: '1px solid #e5e7eb', margin: '0.5rem 0' }}></div>
              
              {/* Mobile Actions: Language, Profile, Logout */}
              <button
                onClick={() => { setLanguage(language === 'EN' ? 'MR' : 'EN'); setMobileMenuOpen(false); }}
                className="mobile-nav-link"
              >
                <span style={{ fontSize: '1.2rem', marginRight: '0.2rem' }}>🌐</span>
                <span>{language === 'EN' ? 'मराठी मध्ये पहा' : 'View in English'}</span>
              </button>

              <button
                onClick={() => { setCurrentPage('profile'); setMobileMenuOpen(false); }}
                className="mobile-nav-link"
              >
                <User size={18} />
                <span>{language === 'EN' ? 'Profile Setup' : 'प्रोफाइल सेटअप'}</span>
                {!isProfileComplete && <span style={{ color: '#e74c3c', fontSize: '1.2rem', marginLeft: '0.5rem' }}>•</span>}
              </button>

              {authUser && (
                <>
                  <button
                    onClick={() => { setCurrentPage('profile'); setMobileMenuOpen(false); }}
                    className="mobile-nav-link"
                  >
                    <span style={{ fontSize: '1.2rem', marginRight: '0.2rem' }}>👤</span>
                    <span>{authUser.name.split(' ')[0]}</span>
                  </button>
                  <button 
                    onClick={() => { onLogout(); setMobileMenuOpen(false); }} 
                    className="mobile-nav-link"
                    style={{ color: '#e74c3c' }}
                  >
                    <span style={{ fontSize: '1.2rem', marginRight: '0.2rem', color: '#e74c3c' }}>🚪</span>
                    <span>{language === 'EN' ? 'Logout' : 'बाहेर पडा'}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Profile Modal */}
      {showProfile && (() => {
        const pm = pmTranslations[language] || pmTranslations.EN;
        return (
          <div
            className="profile-modal-overlay"
            onClick={() => setShowProfile(false)}
          >
            <div className="profile-modal" onClick={(e) => e.stopPropagation()}>
              <div className="profile-modal-header">
                <h2>{pm.modalTitle}</h2>
                <button
                  onClick={() => setShowProfile(false)}
                  className="close-btn"
                >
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
                    <p>{pm.warning}</p>
                  </div>
                )}

                {/* Required Fields */}
                <div className="form-section">
                  <h3>{pm.requiredInfo}</h3>

                  <div className="form-group">
                    <label>{pm.fullName}</label>
                    <input
                      type="text"
                      name="name"
                      value={farmerProfile.name}
                      onChange={handleInputChange}
                      placeholder={pm.fullNamePlaceholder}
                      className={validationErrors.name ? "error-input" : ""}
                    />
                    {validationErrors.name && (
                      <span className="error-text">{validationErrors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>{pm.state}</label>
                    <select
                      name="state"
                      value={farmerProfile.state}
                      onChange={handleInputChange}
                      className={validationErrors.state ? "error-input" : ""}
                    >
                      <option value="">{pm.selectState}</option>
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
                    <label>{pm.landSize}</label>
                    <input
                      type="text"
                      name="landSize"
                      value={farmerProfile.landSize}
                      onChange={handleLandSizeChange}
                      placeholder={pm.landSizePlaceholder}
                      className={validationErrors.landSize ? "error-input" : ""}
                    />
                    {validationErrors.landSize && (
                      <span className="error-text">
                        {validationErrors.landSize}
                      </span>
                    )}
                    <span className="help-text">{pm.landSizeHelp}</span>
                  </div>

                  <div className="form-group">
                    <label>{pm.cropType}</label>
                    <select
                      name="cropType"
                      value={farmerProfile.cropType}
                      onChange={handleInputChange}
                      className={validationErrors.cropType ? "error-input" : ""}
                    >
                      <option value="">{pm.selectCrop}</option>
                      <option value="Rice">{pm.crops.Rice}</option>
                      <option value="Wheat">{pm.crops.Wheat}</option>
                      <option value="Cotton">{pm.crops.Cotton}</option>
                      <option value="Sugarcane">{pm.crops.Sugarcane}</option>
                      <option value="Maize">{pm.crops.Maize}</option>
                      <option value="Pulses">{pm.crops.Pulses}</option>
                      <option value="Vegetables">{pm.crops.Vegetables}</option>
                      <option value="Fruits">{pm.crops.Fruits}</option>
                      <option value="Oilseeds">{pm.crops.Oilseeds}</option>
                      <option value="Tea">{pm.crops.Tea}</option>
                      <option value="Coffee">{pm.crops.Coffee}</option>
                      <option value="Spices">{pm.crops.Spices}</option>
                      <option value="Other">{pm.crops.Other}</option>
                    </select>
                    {validationErrors.cropType && (
                      <span className="error-text">
                        {validationErrors.cropType}
                      </span>
                    )}
                  </div>
                </div>

                {/* Optional Fields */}
                <div className="form-section optional">
                  <h3>{pm.optionalInfo}</h3>

                  <div className="form-group">
                    <label>{pm.phone}</label>
                    <input
                      type="tel"
                      name="phone"
                      value={farmerProfile.phone}
                      onChange={handlePhoneChange}
                      placeholder={pm.phonePlaceholder}
                      maxLength="10"
                      className={validationErrors.phone ? "error-input" : ""}
                    />
                    {validationErrors.phone && (
                      <span className="error-text">{validationErrors.phone}</span>
                    )}
                    <span className="help-text">{pm.phoneHelp}</span>
                  </div>

                  <div className="form-group">
                    <label>{pm.email}</label>
                    <input
                      type="email"
                      name="email"
                      value={farmerProfile.email}
                      onChange={handleInputChange}
                      placeholder={pm.emailPlaceholder}
                      className={validationErrors.email ? "error-input" : ""}
                    />
                    {validationErrors.email && (
                      <span className="error-text">{validationErrors.email}</span>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleProfileUpdate}
                  className="save-profile-btn"
                >
                  {pm.saveProfile}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
};

export default Navbar;
