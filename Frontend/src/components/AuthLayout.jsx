import React from 'react';
import { motion } from 'framer-motion';
import '../pages/Login.css';

export default function AuthLayout({ children, language = 'EN', setLanguage }) {
  return (
    <div className="login-page">
      {/* Floating Language Selection */}
      {setLanguage && (
        <button
          onClick={() => setLanguage(language === 'EN' ? 'MR' : 'EN')}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            zIndex: 1000,
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            border: '1px solid #27ae60',
            background: 'rgba(255, 255, 255, 0.9)',
            color: '#27ae60',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(39, 174, 96, 0.1)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#27ae60';
            e.target.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.9)';
            e.target.style.color = '#27ae60';
          }}
        >
          {language === 'EN' ? 'मराठी' : 'English'}
        </button>
      )}

      {/* Left branding panel */}
      <div className="login-left">
        <div className="login-brand">
          <span className="brand-emoji">🌾</span>
          <h1 className="brand-name">Agrosphere</h1>
          <p className="brand-tagline">
            Personalized Scheme Navigator for Indian Farmers
          </p>
        </div>
        <div className="login-illustration">🚜</div>
        <p className="login-quote">
          "Empowering every farmer with the right information at the right time."
        </p>
      </div>

      {/* Right form panel */}
      <div className="login-right">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
