import React, { useState, useEffect } from 'react';
import { updateProfile } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import './Profile.css';

const t = {
  EN: {
    title: "Complete Your Farmer Profile",
    subtitle: "Provide your farming details to get personalized AI scheme recommendations.",
    personalHeader: "Personal Information",
    nameLabel: "Full Name *",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address (Readonly)",
    phoneLabel: "Phone Number (Readonly)",
    ageLabel: "Age (18-100 Years) *",
    agePlaceholder: "e.g., 45",
    incomeLabel: "Annual Income (₹) *",
    incomePlaceholder: "e.g., 150000",
    categoryLabel: "Category *",
    selectCategory: "Select Category",
    farmingHeader: "Farming Information",
    cropLabel: "Primary Crop Type *",
    selectCrop: "Select Crop Type",
    landLabel: "Land Size (acres) *",
    landPlaceholder: "e.g., 5.5",
    stateLabel: "State *",
    selectState: "Select State",
    submitBtn: "Save Profile & Get Scheme Recommendations",
    saving: "Saving Profile...",
    requiredFields: "All starred (*) fields are mandatory.",
    errors: {
      name: "Name must be at least 3 characters",
      age: "Age must be between 18 and 100",
      income: "Please enter a valid annual income",
      landSize: "Land size must be greater than 0",
      state: "State is required",
      cropType: "Crop type is required",
      category: "Category is required"
    },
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
    },
    states: {
      "Andhra Pradesh": "Andhra Pradesh",
      "Arunachal Pradesh": "Arunachal Pradesh",
      "Assam": "Assam",
      "Bihar": "Bihar",
      "Chhattisgarh": "Chhattisgarh",
      "Goa": "Goa",
      "Gujarat": "Gujarat",
      "Haryana": "Haryana",
      "Himachal Pradesh": "Himachal Pradesh",
      "Jharkhand": "Jharkhand",
      "Karnataka": "Karnataka",
      "Kerala": "Kerala",
      "Madhya Pradesh": "Madhya Pradesh",
      "Maharashtra": "Maharashtra",
      "Manipur": "Manipur",
      "Meghalaya": "Meghalaya",
      "Mizoram": "Mizoram",
      "Nagaland": "Nagaland",
      "Odisha": "Odisha",
      "Punjab": "Punjab",
      "Rajasthan": "Rajasthan",
      "Sikkim": "Sikkim",
      "Tamil Nadu": "Tamil Nadu",
      "Telangana": "Telangana",
      "Tripura": "Tripura",
      "Uttar Pradesh": "Uttar Pradesh",
      "Uttarakhand": "Uttarakhand",
      "West Bengal": "West Bengal"
    }
  },
  MR: {
    title: "तुमची शेतकरी प्रोफाइल पूर्ण करा",
    subtitle: "वैयक्तिकृत एआय योजना शिफारसी मिळवण्यासाठी तुमची शेतीची माहिती प्रविष्ट करा.",
    personalHeader: "वैयक्तिक माहिती",
    nameLabel: "पूर्ण नाव *",
    namePlaceholder: "तुमचे पूर्ण नाव लिहा",
    emailLabel: "ईमेल पत्ता (केवळ वाचनासाठी)",
    phoneLabel: "मोबाईल क्रमांक (केवळ वाचनासाठी)",
    ageLabel: "वय (१८-१०० वर्षे) *",
    agePlaceholder: "उदा., ४५",
    incomeLabel: "वार्षिक उत्पन्न (₹) *",
    incomePlaceholder: "उदा., १५००००",
    categoryLabel: "प्रवर्ग (Category) *",
    selectCategory: "प्रवर्ग निवडा",
    farmingHeader: "शेतीची माहिती",
    cropLabel: "मुख्य पिकाचा प्रकार *",
    selectCrop: "पिकाचा प्रकार निवडा",
    landLabel: "जमिनीचा आकार (एकर) *",
    landPlaceholder: "उदा., ५.५",
    stateLabel: "राज्य *",
    selectState: "राज्य निवडा",
    submitBtn: "प्रोफाइल जतन करा आणि योजना शिफारसी मिळवा",
    saving: "प्रोफाइल जतन करत आहे...",
    requiredFields: "तारांकित (*) सर्व माहिती भरणे अनिवार्य आहे.",
    errors: {
      name: "नाव किमान ३ अक्षरांचे असावे",
      age: "वय १८ ते १०० च्या दरम्यान असावे",
      income: "कृपया वैध वार्षिक उत्पन्न प्रविष्ट करा",
      landSize: "जमिनीचा आकार ० पेक्षा जास्त असावा",
      state: "राज्य निवडणे आवश्यक आहे",
      cropType: "पिकाचा प्रकार निवडणे आवश्यक आहे",
      category: "प्रवर्ग निवडणे आवश्यक आहे"
    },
    crops: {
      Rice: "तांदूळ/भात",
      Wheat: "गहू",
      Cotton: "कापूस",
      Sugarcane: "ऊस",
      Maize: "मका",
      Pulses: "डाळी/कडधान्ये",
      Vegetables: "भाज्या",
      Fruits: "फळे",
      Oilseeds: "तेलबिया",
      Tea: "चहा",
      Coffee: "कॉफी",
      Spices: "मसाले",
      Other: "इतर"
    },
    states: {
      "Andhra Pradesh": "आंध्र प्रदेश",
      "Arunachal Pradesh": "अरुणाचल प्रदेश",
      "Assam": "आसाम",
      "Bihar": "बिहार",
      "Chhattisgarh": "छत्तीसगड",
      "Goa": "गोवा",
      "Gujarat": "गुजरात",
      "Haryana": "हरियाणा",
      "Himachal Pradesh": "हिमाचल प्रदेश",
      "Jharkhand": "झारखंड",
      "Karnataka": "कर्नाटक",
      "Kerala": "केरळ",
      "Madhya Pradesh": "मध्य प्रदेश",
      "Maharashtra": "महाराष्ट्र",
      "Manipur": "मणिपूर",
      "Meghalaya": "मेघालय",
      "Mizoram": "मिझोराम",
      "Nagaland": "नागालँड",
      "Odisha": "ओडिशा",
      "Punjab": "पंजाब",
      "Rajasthan": "राजस्थान",
      "Sikkim": "सिक्कीम",
      "Tamil Nadu": "तमिळनाडू",
      "Telangana": "तेलंगणा",
      "Tripura": "त्रिपुरा",
      "Uttar Pradesh": "उत्तर प्रदेश",
      "Uttarakhand": "उत्तराखंड",
      "West Bengal": "पश्चिम बंगाल"
    }
  }
};

const categories = ["General", "OBC", "SC", "ST", "EWS", "Other"];

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal"
];

export default function ProfilePage({ farmerProfile, setFarmerProfile, setCurrentPage, language = 'EN' }) {
  const { updateUser } = useAuth();
  const c = t[language] || t.EN;

  const [formData, setFormData] = useState({
    name: farmerProfile.name || '',
    email: farmerProfile.email || '',
    phone: farmerProfile.phone || '',
    age: farmerProfile.age || '',
    income: farmerProfile.income || '',
    category: farmerProfile.category || '',
    cropType: farmerProfile.cropType || '',
    landSize: farmerProfile.landSize || '',
    state: farmerProfile.state || ''
  });

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [apiError, setApiError] = useState('');
  const [apiSuccess, setApiSuccess] = useState('');

  // Update initial form values if farmerProfile props change
  useEffect(() => {
    setFormData({
      name: farmerProfile.name || '',
      email: farmerProfile.email || '',
      phone: farmerProfile.phone || '',
      age: farmerProfile.age || '',
      income: farmerProfile.income || '',
      category: farmerProfile.category || '',
      cropType: farmerProfile.cropType || '',
      landSize: farmerProfile.landSize || '',
      state: farmerProfile.state || ''
    });
  }, [farmerProfile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
    setApiError('');
  };

  const handleNumericChange = (e) => {
    const { name, value } = e.target;
    // Allow digits and decimals for landSize, only digits for age
    const sanitized = name === 'landSize' 
      ? value.replace(/[^\d.]/g, '') 
      : value.replace(/\D/g, '');
    
    setFormData(prev => ({ ...prev, [name]: sanitized }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
    setApiError('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name || formData.name.trim().length < 3) {
      newErrors.name = c.errors.name;
    }
    const ageVal = parseInt(formData.age);
    if (!formData.age || isNaN(ageVal) || ageVal < 18 || ageVal > 100) {
      newErrors.age = c.errors.age;
    }
    const incomeVal = parseFloat(formData.income);
    if (!formData.income || isNaN(incomeVal) || incomeVal < 0) {
      newErrors.income = c.errors.income;
    }
    if (!formData.category) {
      newErrors.category = c.errors.category;
    }
    if (!formData.cropType) {
      newErrors.cropType = c.errors.cropType;
    }
    const landVal = parseFloat(formData.landSize);
    if (!formData.landSize || isNaN(landVal) || landVal <= 0) {
      newErrors.landSize = c.errors.landSize;
    }
    if (!formData.state) {
      newErrors.state = c.errors.state;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSaving(true);
    setApiError('');
    setApiSuccess('');

    try {
      const payload = {
        name: formData.name.trim(),
        age: parseInt(formData.age),
        income: parseFloat(formData.income),
        category: formData.category,
        cropType: formData.cropType,
        landSize: parseFloat(formData.landSize),
        state: formData.state
      };

      const res = await updateProfile(payload);
      
      if (res.data.success) {
        // Update globally via AuthContext
        updateUser(res.data.user);
        
        // Update local component state
        setFarmerProfile(res.data.user);
        
        setApiSuccess(language === 'EN' 
          ? "Profile saved successfully! Redirecting to Dashboard..." 
          : "प्रोफाइल यशस्वीरित्या जतन केली! मुख्यपृष्ठावर नेले जात आहे...");
        
        setTimeout(() => {
          setCurrentPage('schemes');
        }, 1500);
      } else {
        setApiError(res.data.message || 'Failed to update profile');
      }
    } catch (err) {
      console.error(err);
      setApiError(err.response?.data?.message || 'Error occurred while saving profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="profile-page-container">
      <div className="profile-card-premium animate-fade-in">
        <div className="profile-title-area">
          <h2>{c.title}</h2>
          <p>{c.subtitle}</p>
        </div>

        {apiError && (
          <div className="profile-alert-box error">
            ⚠️ {apiError}
          </div>
        )}

        {apiSuccess && (
          <div className="profile-alert-box success">
            ✅ {apiSuccess}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Section: Personal Details */}
          <div className="profile-section-divider">
            {c.personalHeader}
          </div>

          <div className="profile-grid-2">
            <div className="profile-input-group">
              <label>{c.nameLabel}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={c.namePlaceholder}
                disabled={isSaving}
              />
              {errors.name && <span className="profile-error-text">❌ {errors.name}</span>}
            </div>

            <div className="profile-input-group">
              <label>{c.ageLabel}</label>
              <input
                type="text"
                name="age"
                value={formData.age}
                onChange={handleNumericChange}
                placeholder={c.agePlaceholder}
                disabled={isSaving}
              />
              {errors.age && <span className="profile-error-text">❌ {errors.age}</span>}
            </div>
          </div>

          <div className="profile-grid-2">
            <div className="profile-input-group">
              <label>{c.incomeLabel}</label>
              <input
                type="text"
                name="income"
                value={formData.income}
                onChange={handleNumericChange}
                placeholder={c.incomePlaceholder}
                disabled={isSaving}
              />
              {errors.income && <span className="profile-error-text">❌ {errors.income}</span>}
            </div>

            <div className="profile-input-group">
              <label>{c.categoryLabel}</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={isSaving}
              >
                <option value="">{c.selectCategory}</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="profile-error-text">❌ {errors.category}</span>}
            </div>
          </div>

          <div className="profile-grid-2">
            <div className="profile-input-group">
              <label>{c.emailLabel}</label>
              <input
                type="email"
                value={formData.email}
                readOnly
              />
            </div>

            <div className="profile-input-group">
              <label>{c.phoneLabel}</label>
              <input
                type="tel"
                value={formData.phone}
                readOnly
              />
            </div>
          </div>

          {/* Section: Farming Details */}
          <div className="profile-section-divider">
            {c.farmingHeader}
          </div>

          <div className="profile-grid-2">
            <div className="profile-input-group">
              <label>{c.cropLabel}</label>
              <select
                name="cropType"
                value={formData.cropType}
                onChange={handleChange}
                disabled={isSaving}
              >
                <option value="">{c.selectCrop}</option>
                {Object.keys(c.crops).map(cropKey => (
                  <option key={cropKey} value={cropKey}>
                    {c.crops[cropKey]}
                  </option>
                ))}
              </select>
              {errors.cropType && <span className="profile-error-text">❌ {errors.cropType}</span>}
            </div>

            <div className="profile-input-group">
              <label>{c.landLabel}</label>
              <input
                type="text"
                name="landSize"
                value={formData.landSize}
                onChange={handleNumericChange}
                placeholder={c.landPlaceholder}
                disabled={isSaving}
              />
              {errors.landSize && <span className="profile-error-text">❌ {errors.landSize}</span>}
            </div>
          </div>

          <div className="profile-input-group" style={{ marginBottom: '2rem' }}>
            <label>{c.stateLabel}</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              disabled={isSaving}
            >
              <option value="">{c.selectState}</option>
              {states.map(state => (
                <option key={state} value={state}>
                  {c.states[state] || state}
                </option>
              ))}
            </select>
            {errors.state && <span className="profile-error-text">❌ {errors.state}</span>}
          </div>

          <button
            type="submit"
            className="profile-submit-btn-premium"
            disabled={isSaving}
          >
            {isSaving ? c.saving : c.submitBtn}
          </button>

          <p className="profile-required-hint">{c.requiredFields}</p>
        </form>
      </div>
    </div>
  );
}
