// // ==================== FILE: src/pages/scheme.jsx ====================
// import React, { useState, useEffect } from 'react';
// import SchemeCard from '../components/schemecard';
// import './scheme.css';

// // API Configuration
// const API_BASE_URL = 'http://localhost:8084/api';

// const SchemesPage = ({ farmerProfile }) => {
//   // State for profile-based schemes
//   const [profileSchemes, setProfileSchemes] = useState([]);
//   const [profileLoading, setProfileLoading] = useState(false);
  
//   // State for additional eligibility form
//   const [formData, setFormData] = useState({
//     age: '',
//     income: '',
//     category: 'General'
//   });
//   const [additionalSchemes, setAdditionalSchemes] = useState([]);
//   const [formLoading, setFormLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Comprehensive profile validation
//   const validateProfile = () => {
//     const errors = [];

//     if (!farmerProfile?.name?.trim() || farmerProfile.name.trim().length < 3) {
//       errors.push('Name must be at least 3 characters');
//     }

//     if (!farmerProfile?.state?.trim()) {
//       errors.push('State is required');
//     }

//     const landSize = Number(farmerProfile?.landSize);
//     if (!farmerProfile?.landSize || isNaN(landSize) || landSize <= 0) {
//       errors.push('Land size must be greater than 0');
//     }

//     if (!farmerProfile?.cropType?.trim()) {
//       errors.push('Crop type is required');
//     }

//     return errors;
//   };

//   const validationErrors = validateProfile();
//   const isProfileComplete = validationErrors.length === 0;

//   // Fetch schemes based on profile when profile becomes complete
//   useEffect(() => {
//     if (isProfileComplete) {
//       fetchProfileBasedSchemes();
//     } else {
//       setProfileSchemes([]);
//     }
//   }, [isProfileComplete, farmerProfile.name, farmerProfile.state, farmerProfile.landSize, farmerProfile.cropType]);

//   // API CALL 1: Fetch schemes based on saved profile
//   const fetchProfileBasedSchemes = async () => {
//     setProfileLoading(true);
//     setError(null);

//     try {
//       const response = await fetch(`${API_BASE_URL}/farmer/profile-schemes`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: farmerProfile.name.trim(),
//           state: farmerProfile.state.trim(),
//           landSize: parseFloat(farmerProfile.landSize),
//           cropType: farmerProfile.cropType.trim()
//         })
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setProfileSchemes(data.schemes || []);
//     } catch (err) {
//       console.error('Error fetching profile schemes:', err);
//       setProfileSchemes(getProfileDemoSchemes());
//     } finally {
//       setProfileLoading(false);
//     }
//   };

//   // API CALL 2: Find additional eligible schemes with more details
//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Validate profile again before submission
//     if (!isProfileComplete) {
//       setError('Please complete your profile with valid data before searching for schemes.');
//       return;
//     }

//     // Validate form fields
//     const age = Number(formData.age);
//     if (!formData.age || isNaN(age) || age < 18 || age > 100) {
//       setError('Please enter a valid age between 18 and 100');
//       return;
//     }

//     const income = Number(formData.income);
//     if (!formData.income || isNaN(income) || income < 0) {
//       setError('Please enter a valid income (0 or greater)');
//       return;
//     }

//     setFormLoading(true);
//     setError(null);
//     setAdditionalSchemes([]);

//     try {
//       const requestData = {
//         name: farmerProfile.name.trim(),
//         state: farmerProfile.state.trim(),
//         landSize: parseFloat(farmerProfile.landSize),
//         cropType: farmerProfile.cropType.trim(),
//         age: parseInt(formData.age),
//         income: parseFloat(formData.income),
//         category: formData.category
//       };

//       const response = await fetch(`${API_BASE_URL}/farmer/eligibility`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(requestData)
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setAdditionalSchemes(data.schemes || []);
//     } catch (err) {
//       console.error('Error fetching eligible schemes:', err);
//       setError('Failed to fetch schemes. Please ensure the backend is running on localhost:8080');
//       setAdditionalSchemes(getAdditionalDemoSchemes());
//     } finally {
//       setFormLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
    
//     // Validate input based on field
//     if (name === 'age') {
//       const age = value.replace(/\D/g, '');
//       if (age === '' || (Number(age) >= 0 && Number(age) <= 100)) {
//         setFormData({ ...formData, [name]: age });
//       }
//     } else if (name === 'income') {
//       if (value === '' || /^\d*\.?\d*$/.test(value)) {
//         setFormData({ ...formData, [name]: value });
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
    
//     if (error) setError(null);
//   };

//   return (
//     <div className="schemes-page">
//       <div className="schemes-container">
//         <h1 className="schemes-title">Your Personalized Scheme Recommendations</h1>

//         {/* Profile Status Section */}
//         {!isProfileComplete ? (
//           <div className="profile-incomplete-message">
//             <div className="message-icon">👤</div>
//             <h3>Complete Your Profile First</h3>
//             <p>Please complete your farmer profile with valid information to see personalized scheme recommendations.</p>
//             <div className="missing-fields">
//               <h4>Issues Found:</h4>
//               <ul>
//                 {validationErrors.map((error, index) => (
//                   <li key={index}>❌ {error}</li>
//                 ))}
//               </ul>
//               <p className="help-text">Click the profile icon (🌾) at the top right to update your information.</p>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* Profile-Based Schemes Section */}
//             <div className="profile-schemes-section">
//               <div className="section-header">
//                 <h2>Schemes Based on Your Profile</h2>
//                 <div className="profile-info">
//                   <span>📍 {farmerProfile.state}</span>
//                   <span>🌾 {farmerProfile.cropType}</span>
//                   <span>📏 {farmerProfile.landSize} acres</span>
//                 </div>
//               </div>

//               {profileLoading ? (
//                 <div className="loading-state">
//                   <div className="spinner"></div>
//                   <p>Loading personalized schemes...</p>
//                 </div>
//               ) : profileSchemes.length > 0 ? (
//                 <div className="schemes-grid">
//                   {profileSchemes.map((scheme, index) => (
//                     <SchemeCard key={`profile-${index}`} {...scheme} isRecommended={true} />
//                   ))}
//                 </div>
//               ) : (
//                 <div className="no-results">
//                   No schemes found based on your profile. Try filling the form below for more options.
//                 </div>
//               )}
//             </div>

//             {/* Divider */}
//             <div className="section-divider">
//               <span>Find More Eligible Schemes</span>
//             </div>

//             {/* Additional Eligibility Form Section */}
//             <div className="additional-schemes-section">
//               <div className="section-header">
//                 <h2>Find Additional Eligible Schemes</h2>
//                 <p>Provide more details to discover additional schemes you may be eligible for</p>
//               </div>

//               <div className="eligibility-form-container">
//                 <div className="form-fields">
//                   <div className="form-row">
//                     <div className="form-group">
//                       <label>Your Age (18-100) *</label>
//                       <input
//                         type="number"
//                         name="age"
//                         value={formData.age}
//                         onChange={handleChange}
//                         required
//                         min="18"
//                         max="100"
//                         placeholder="Enter your age"
//                       />
//                     </div>

//                     <div className="form-group">
//                       <label>Annual Income (₹) *</label>
//                       <input
//                         type="text"
//                         name="income"
//                         value={formData.income}
//                         onChange={handleChange}
//                         required
//                         placeholder="Enter annual income"
//                       />
//                       <span className="help-text">Enter positive numbers only</span>
//                     </div>
//                   </div>

//                   <div className="form-group">
//                     <label>Category *</label>
//                     <select
//                       name="category"
//                       value={formData.category}
//                       onChange={handleChange}
//                       required
//                     >
//                       <option value="General">General</option>
//                       <option value="SC">SC (Scheduled Caste)</option>
//                       <option value="ST">ST (Scheduled Tribe)</option>
//                       <option value="OBC">OBC (Other Backward Classes)</option>
//                     </select>
//                   </div>

//                   <button
//                     onClick={handleSubmit}
//                     disabled={formLoading || !formData.age || !formData.income}
//                     className="submit-button"
//                   >
//                     {formLoading ? 'Searching Additional Schemes...' : 'Find More Schemes'}
//                   </button>
//                 </div>
//               </div>

//               {/* Error Message */}
//               {error && (
//                 <div className="error-message">
//                   <div className="error-icon">⚠️</div>
//                   <div className="error-content">
//                     <p>{error}</p>
//                     {error.includes('backend') && (
//                       <p className="error-sub">Showing demo schemes for reference</p>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {/* Additional Schemes Results */}
//               {additionalSchemes.length > 0 && (
//                 <div className="schemes-results">
//                   <h3 className="results-title">
//                     Additional Schemes ({additionalSchemes.length})
//                   </h3>
//                   <div className="schemes-grid">
//                     {additionalSchemes.map((scheme, index) => (
//                       <SchemeCard key={`additional-${index}`} {...scheme} />
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// // Demo data functions
// const getProfileDemoSchemes = () => [
//   {
//     title: "State Agricultural Credit Scheme",
//     description: "Special credit facility for farmers in your state with subsidized interest rates for crop cultivation.",
//     eligibility: "Farmers with landholding in the state",
//     benefits: "Low interest loans up to ₹5 lakhs",
//     link: "#"
//   },
//   {
//     title: "Crop-Specific Subsidy Program",
//     description: "Government subsidy for cultivation of your specific crop type, including seed and fertilizer support.",
//     eligibility: "Based on crop type and land size",
//     benefits: "Up to 50% subsidy on inputs",
//     link: "#"
//   }
// ];

// const getAdditionalDemoSchemes = () => [
//   {
//     title: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
//     description: "Direct income support of ₹6,000 per year to all farmer families having cultivable land.",
//     eligibility: "All landholding farmers, irrespective of size",
//     benefits: "₹2,000 per installment, 3 times a year",
//     link: "https://pmkisan.gov.in/"
//   },
//   {
//     title: "Kisan Credit Card (KCC)",
//     description: "Provides credit support to farmers for cultivation and post-harvest expenses.",
//     eligibility: "All farmers including tenant farmers",
//     benefits: "Credit limit based on land and crop",
//     link: "https://www.india.gov.in/spotlight/kisan-credit-card-kcc"
//   },
//   {
//     title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
//     description: "Crop insurance providing financial support in case of crop failure.",
//     eligibility: "Farmers growing notified crops",
//     benefits: "Premium: 2% for Kharif, 1.5% for Rabi",
//     link: "https://pmfby.gov.in/"
//   }
// ];

// export default SchemesPage;
// ==================== FILE: src/pages/scheme.jsx ====================
import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import SchemeCard from '../components/schemecard';
import './scheme.css';

const t = {
  EN: {
    loadingTitle: "Loading schemes...",
    loadingDesc: "Please wait while we fetch schemes matching your profile",
    profileIncompleteTitle: "Complete Your Profile First",
    profileIncompleteDesc: "Please complete your farmer profile to see schemes matching your state and crop type.",
    pleaseProvide: "Please provide:",
    state: "State",
    cropType: "Crop Type",
    profileHint: "Click the profile icon (👤) at the top right to update your information.",
    failedLoad: "Failed to Load Schemes",
    retry: "Retry",
    noSchemes: "No Schemes Found",
    noSchemesDesc: "No schemes available for state and crop type combinations.",
    stateLabel: "State:",
    cropLabel: "Crop:",
    headerTitle: "Schemes for Your Profile",
    specificTitle: "Schemes for : ",
    specificDesc: "Specifically designed for your state and crop type",
    universalTitle: "National & General Schemes",
    universalDesc: "Available for all states and crop types"
  },
  MR: {
    loadingTitle: "योजना लोड होत आहेत...",
    loadingDesc: "कृपया तुमच्या प्रोफाइलशी जुळणाऱ्या योजना शोधत असताना प्रतीक्षा करा",
    profileIncompleteTitle: "आधी तुमची प्रोफाइल पूर्ण करा",
    profileIncompleteDesc: "तुमच्या पिकासाठी व राज्यासाठी योग्य योजना पाहण्यासाठी कृपया तुमची शेतकरी प्रोफाइल पूर्ण करा.",
    pleaseProvide: "कृपया माहिती द्या:",
    state: "राज्य",
    cropType: "पिकाचा प्रकार",
    profileHint: "माहिती अपडेट करण्यासाठी उजवीकडे वरील प्रोफाइल चिन्हावर (👤) क्लिक करा.",
    failedLoad: "योजना लोड करण्यात अक्षम",
    retry: "पुन्हा प्रयत्न करा",
    noSchemes: "कोणतीही योजना सापडली नाही",
    noSchemesDesc: "निवडलेल्या राज्य आणि पिकासाठी सध्या कोणतीही योजना उपलब्ध नाही.",
    stateLabel: "राज्य:",
    cropLabel: "पीक:",
    headerTitle: "तुमच्या प्रोफाइलसाठी उपलब्ध योजना",
    specificTitle: "विशेष योजना : ",
    specificDesc: "विशेषतः तुमच्या राज्य आणि पिकाच्या प्रकारासाठी डिझाइन केलेल्या योजना",
    universalTitle: "राष्ट्रीय आणि सामान्य योजना",
    universalDesc: "सर्व राज्ये आणि पिकांच्या प्रकारांसाठी उपलब्ध योजना"
  }
};

const SchemesPage = ({ farmerProfile, language = 'EN' }) => {
  const content = t[language] || t.EN;

  // State management
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Validate if profile is complete
  const isProfileComplete = farmerProfile?.state?.trim() && farmerProfile?.cropType?.trim();

  // Fetch schemes from backend
  useEffect(() => {
    if (!isProfileComplete) {
      setSchemes([]);
      setLoading(false);
      return;
    }

    const fetchSchemes = async () => {
      console.log('🚀 Starting to fetch schemes from backend...');
      
      try {
        setLoading(true);
        setError(null);
        
        // Make API call using API instance (with JWT header)
        const response = await API.post('/recommendations', {
          ...farmerProfile,
          profileCompleted: true
        });
        
        console.log('✅ API Response:', response.data);
        console.log(`📊 Total schemes fetched: ${response.data.length}`);
        
        // Map the backend response to unwrap the nested scheme object 
        // and attach the ML reason so the SchemeCard can render it properly
        const mappedSchemes = response.data.map(res => ({
          ...res.scheme,
          reason: res.reason,
          probability: res.probability
        }));
        
        // Store unwrapped schemes in state
        setSchemes(mappedSchemes);
        
      } catch (err) {
        console.error('❌ Error fetching schemes:', err);
        setError(
          err.response?.data?.message || 
          err.message || 
          'Failed to fetch schemes from server'
        );
      } finally {
        setLoading(false);
        console.log('🏁 Fetch operation completed');
      }
    };

    fetchSchemes();
  }, [isProfileComplete, farmerProfile?.state, farmerProfile?.cropType]);

  // Filter schemes into two categories (now working correctly since object is flattened)
  const allSchemes = schemes.filter(scheme => {
    const stateMatch = scheme.state?.toLowerCase() === 'all' || scheme.state?.toLowerCase() === farmerProfile.state?.toLowerCase();
    const cropsMatch = scheme.crops?.toLowerCase() === 'all' || scheme.crops?.toLowerCase() === farmerProfile.cropType?.toLowerCase();
    return stateMatch && cropsMatch;
  });

  const specificSchemes = allSchemes.filter(scheme => {
    const stateMatch = scheme.state?.toLowerCase() === farmerProfile.state?.toLowerCase();
    const cropsMatch = scheme.crops?.toLowerCase() === farmerProfile.cropType?.toLowerCase();
    return stateMatch || cropsMatch;
  });

  const universalSchemes = allSchemes.filter(scheme => {
    return (scheme.state?.toLowerCase() === 'all' || scheme.crops?.toLowerCase() === 'all');
  });

  // Render loading state
  if (loading && isProfileComplete) {
    return (
      <div className="schemes-page">
        <div className="schemes-container">
          <div className="loading-state">
            <div className="spinner"></div>
            <h2>{content.loadingTitle}</h2>
            <p>{content.loadingDesc}</p>
          </div>
        </div>
      </div>
    );
  }

  // Render profile incomplete state
  if (!isProfileComplete) {
    return (
      <div className="schemes-page">
        <div className="schemes-container">
          <div className="profile-incomplete-state">
            <div className="incomplete-icon">👤</div>
            <h2>{content.profileIncompleteTitle}</h2>
            <p>{content.profileIncompleteDesc}</p>
            <div className="required-fields">
              <h4>{content.pleaseProvide}</h4>
              <ul>
                {!farmerProfile?.state?.trim() && <li>✓ {content.state}</li>}
                {!farmerProfile?.cropType?.trim() && <li>✓ {content.cropType}</li>}
              </ul>
            </div>
            <p className="hint-text">{content.profileHint}</p>
          </div>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="schemes-page">
        <div className="schemes-container">
          <div className="error-state">
            <div className="error-icon">⚠️</div>
            <h2>{content.failedLoad}</h2>
            <p className="error-message">{error}</p>
            <button 
              className="retry-button"
              onClick={() => window.location.reload()}
            >
              {content.retry}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render empty state
  if (allSchemes.length === 0) {
    return (
      <div className="schemes-page">
        <div className="schemes-container">
          <div className="profile-info-bar">
            <span className="info-item">📍 {content.stateLabel} {farmerProfile.state}</span>
            <span className="info-item">🌾 {content.cropLabel} {farmerProfile.cropType}</span>
          </div>
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h2>{content.noSchemes}</h2>
            <p>{content.noSchemesDesc}</p>
          </div>
        </div>
      </div>
    );
  }

  // Render schemes grid
  return (
    <div className="schemes-page">
      <div className="schemes-container">
        <div className="schemes-header">
          <h1>{content.headerTitle}</h1>
          <div className="profile-info-bar">
            <span className="info-item">📍 {content.stateLabel} <strong>{farmerProfile.state}</strong></span>
            <span className="info-item">🌾 {content.cropLabel} <strong>{farmerProfile.cropType}</strong></span>
          </div>
        </div>

        {/* Specific Schemes Section */}
        {specificSchemes.length > 0 && (
          <div className="schemes-section">
            <h2 className="section-title">{content.specificTitle} {farmerProfile.state} - {farmerProfile.cropType}</h2>
            <p className="section-subtitle">{content.specificDesc}</p>
            <div className="schemes-grid">
              {specificSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  language={language}
                />
              ))}
            </div>
          </div>
        )}

        {/* Universal Schemes Section */}
        {universalSchemes.length > 0 && (
          <div className="schemes-section">
            <h2 className="section-title">{content.universalTitle}</h2>
            <p className="section-subtitle">{content.universalDesc}</p>
            <div className="schemes-grid">
              {universalSchemes.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  language={language}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchemesPage;