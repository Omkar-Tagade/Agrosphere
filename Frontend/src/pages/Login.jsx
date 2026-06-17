import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loginUser, registerUser } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import AuthLayout from '../components/AuthLayout';
import './Login.css';

const t = {
  EN: {
    welcomeBack: "Welcome Back",
    createAccount: "Create Account",
    loginDesc: "Login to your Agrosphere account",
    registerDesc: "Register to explore government schemes",
    fullNameLabel: "Full Name *",
    fullNamePlaceholder: "Enter your full name",
    mobileLabel: "Mobile Number *",
    mobilePlaceholder: "Enter 10-digit mobile number",
    emailLabel: "Email Address (Optional)",
    emailPlaceholder: "Enter email address",
    loginBtn: "Login",
    loggingIn: "Logging in...",
    registerBtn: "Create Account",
    registering: "Creating Account...",
    or: "or",
    alreadyHaveAccount: "Already have an account? ",
    dontHaveAccount: "Don't have an account? ",
    loginHere: "Login here",
    registerHere: "Register here",
    validation: {
      mobileDigits: "Mobile number must contain exactly 10 digits.",
      successLogin: "Logged in successfully! Redirecting...",
      successRegister: "Account created successfully! Auto-logging in..."
    }
  },
  MR: {
    welcomeBack: "पुन्हा स्वागत आहे",
    createAccount: "नवीन खाते तयार करा",
    loginDesc: "तुमच्या ॲग्रोस्फीअर खात्यामध्ये लॉगिन करा",
    registerDesc: "सरकारी योजना शोधण्यासाठी नोंदणी करा",
    fullNameLabel: "पूर्ण नाव *",
    fullNamePlaceholder: "तुमचे पूर्ण नाव लिहा",
    mobileLabel: "मोबाईल क्रमांक *",
    mobilePlaceholder: "१०-अंकी मोबाईल नंबर लिहा",
    emailLabel: "ईमेल पत्ता (पर्यायी)",
    emailPlaceholder: "ईमेल पत्ता लिहा",
    loginBtn: "लॉगिन करा",
    loggingIn: "लॉगिन होत आहे...",
    registerBtn: "खाते तयार करा",
    registering: "खाते तयार होत आहे...",
    or: "किंवा",
    alreadyHaveAccount: "आधीपासूनच खाते आहे? ",
    dontHaveAccount: "खाते नाही? ",
    loginHere: "येथे लॉगिन करा",
    registerHere: "येथे नोंदणी करा",
    validation: {
      mobileDigits: "मोबाईल क्रमांक अचूक १० अंकी असावा.",
      successLogin: "लॉगिन यशस्वी झाले! पुढे पाठवले जात आहे...",
      successRegister: "खाते यशस्वीरित्या तयार झाले! स्वयंचलित लॉगिन होत आहे..."
    }
  }
};

export default function Login({ setCurrentPage, language = 'EN', setLanguage }) {
  const { login } = useAuth();
  const c = t[language] || t.EN;

  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    mobileNumber: '',
    email: '',
  });

  const handleChange = (e) => {
    setError('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateMobile = (num) => {
    return /^\d{10}$/.test(num);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateMobile(formData.mobileNumber)) {
      setError(c.validation.mobileDigits);
      return;
    }

    setIsLoading(true);
    try {
      const res = await loginUser({
        mobileNumber: formData.mobileNumber
      });
      
      setSuccess(c.validation.successLogin);
      setTimeout(() => {
        login(res.data.user, res.data.token);
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || (language === 'EN' ? 'Login failed. Mobile number might not be registered.' : 'लॉगिन अयशस्वी. मोबाईल नंबर नोंदणीकृत नसावा.'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateMobile(formData.mobileNumber)) {
      setError(c.validation.mobileDigits);
      return;
    }

    setIsLoading(true);
    try {
      const res = await registerUser({
        name: formData.name,
        phone: formData.mobileNumber,
        email: formData.email || null
      });

      setSuccess(c.validation.successRegister);
      setTimeout(() => {
        login(res.data.user, res.data.token);
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || (language === 'EN' ? 'Registration failed. Try again.' : 'नोंदणी अयशस्वी. पुन्हा प्रयत्न करा.'));
    } finally {
      setIsLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister(!isRegister);
    setError('');
    setSuccess('');
    setFormData({ name: '', mobileNumber: '', email: '' });
  };

  return (
    <AuthLayout language={language} setLanguage={setLanguage}>
      <div className="login-header">
        <h2>{isRegister ? c.createAccount : c.welcomeBack}</h2>
        <p>{isRegister ? c.registerDesc : c.loginDesc}</p>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            className="error-alert"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            ⚠️ {error}
          </motion.div>
        )}
        {success && (
          <motion.div
            className="error-alert"
            style={{ background: '#eaffea', color: '#27ae60', borderLeftColor: '#2ecc71' }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            ✅ {success}
          </motion.div>
        )}
      </AnimatePresence>

      <form className="login-form" onSubmit={isRegister ? handleRegisterSubmit : handleLoginSubmit}>
        {isRegister && (
          <div className="form-group">
            <label>{c.fullNameLabel}</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={c.fullNamePlaceholder}
              required
              className="form-input"
              disabled={isLoading}
            />
          </div>
        )}

        <div className="form-group">
          <label>{c.mobileLabel}</label>
          <input
            type="tel"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, '');
              if (val.length <= 10) {
                setFormData({ ...formData, mobileNumber: val });
              }
              setError('');
            }}
            placeholder={c.mobilePlaceholder}
            required
            className="form-input"
            disabled={isLoading}
          />
        </div>

        {isRegister && (
          <div className="form-group">
            <label>{c.emailLabel}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={c.emailPlaceholder}
              className="form-input"
              disabled={isLoading}
            />
          </div>
        )}

        <motion.button
          type="submit"
          className="btn-login"
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLoading
            ? isRegister ? c.registering : c.loggingIn
            : isRegister ? c.registerBtn : c.loginBtn}
        </motion.button>
      </form>

      <div className="divider"><span>{c.or}</span></div>

      <p className="switch-mode">
        {isRegister ? c.alreadyHaveAccount : c.dontHaveAccount}
        <button className="switch-btn" onClick={switchMode} disabled={isLoading}>
          {isRegister ? c.loginHere : c.registerHere}
        </button>
      </p>
    </AuthLayout>
  );
}
