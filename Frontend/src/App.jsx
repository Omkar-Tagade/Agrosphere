import React, { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Footer from './components/Footer';
import HomePage from './pages/home';
import SchemesPage from './pages/scheme';
import AboutPage from './pages/About';
import ContactPage from './pages/contact';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';
import ProfilePage from './pages/Profile';
import Chatbot from './components/Chatbot';
import './App.css';

const App = () => {
  const { user, logout, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  // Language Support State
  const [language, setLanguage] = useState(() => localStorage.getItem('agro_lang') || 'EN');

  useEffect(() => {
    localStorage.setItem('agro_lang', language);
  }, [language]);

  // ── Farmer Profile State ───────────────────────────────────
  const [farmerProfile, setFarmerProfile] = useState(() => {
    const saved = localStorage.getItem('farmerProfile');
    return saved ? JSON.parse(saved) : {
      name: '',
      state: '',
      landSize: '',
      cropType: '',
      phone: '',
      email: '',
      age: '',
      income: '',
      category: '',
      profileCompleted: false,
    };
  });

  // Persist farmer profile on change
  useEffect(() => {
    localStorage.setItem('farmerProfile', JSON.stringify(farmerProfile));
  }, [farmerProfile]);

  // Sync profile fields with logged in user details
  useEffect(() => {
    if (user) {
      setFarmerProfile((prev) => ({
        ...prev,
        name: user.name || prev.name || '',
        email: user.email || prev.email || '',
        phone: user.phone || prev.phone || '',
        state: user.state !== null && user.state !== undefined ? user.state : '',
        landSize: user.landSize !== null && user.landSize !== undefined ? user.landSize : '',
        cropType: user.cropType !== null && user.cropType !== undefined ? user.cropType : '',
        age: user.age !== null && user.age !== undefined ? user.age : '',
        income: user.income !== null && user.income !== undefined ? user.income : '',
        category: user.category !== null && user.category !== undefined ? user.category : '',
        profileCompleted: user.profileCompleted || prev.profileCompleted || false,
      }));
    }
  }, [user]);

  // Redirect users dynamically based on authentication state and profile completion
  useEffect(() => {
    if (loading) return;

    if (user) {
      // Check if profile is complete
      const isComplete = user.profileCompleted || (
        farmerProfile.cropType && farmerProfile.cropType !== 'Not specified' &&
        farmerProfile.landSize && Number(farmerProfile.landSize) > 0 &&
        farmerProfile.state && farmerProfile.state !== 'Not specified' &&
        farmerProfile.age &&
        farmerProfile.income !== undefined && farmerProfile.income !== null && farmerProfile.income !== '' &&
        farmerProfile.category
      );

      if (!isComplete) {
        if (currentPage !== 'profile') {
          setCurrentPage('profile');
        }
      } else {
        if (currentPage === 'login') {
          setCurrentPage('home');
        }
      }
    } else {
      // If user is logged out, restrict to login page only
      if (currentPage !== 'login') {
        setCurrentPage('login');
      }
    }
  }, [user, loading, currentPage, farmerProfile]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <div style={{ fontSize: '1.5rem', color: '#27ae60', fontWeight: '500' }}>🌱 Loading Agrosphere...</div>
      </div>
    );
  }

  // ── Page Renderer ──────────────────────────────────────────
  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <Login setCurrentPage={setCurrentPage} language={language} setLanguage={setLanguage} />;
      case 'home':
        return (
          <ProtectedRoute setCurrentPage={setCurrentPage}>
            <HomePage setCurrentPage={setCurrentPage} language={language} farmerProfile={farmerProfile} />
          </ProtectedRoute>
        );
      case 'schemes':
        return (
          <ProtectedRoute setCurrentPage={setCurrentPage}>
            <SchemesPage farmerProfile={farmerProfile} language={language} />
          </ProtectedRoute>
        );
      case 'profile':
        return (
          <ProtectedRoute setCurrentPage={setCurrentPage}>
            <ProfilePage
              farmerProfile={farmerProfile}
              setFarmerProfile={setFarmerProfile}
              setCurrentPage={setCurrentPage}
              language={language}
            />
          </ProtectedRoute>
        );
      case 'about':
        return (
          <ProtectedRoute setCurrentPage={setCurrentPage}>
            <AboutPage language={language} />
          </ProtectedRoute>
        );
      case 'contact':
        return (
          <ProtectedRoute setCurrentPage={setCurrentPage}>
            <ContactPage language={language} />
          </ProtectedRoute>
        );
      default:
        return (
          <ProtectedRoute setCurrentPage={setCurrentPage}>
            <HomePage setCurrentPage={setCurrentPage} language={language} farmerProfile={farmerProfile} />
          </ProtectedRoute>
        );
    }
  };

  const isAuthPage = currentPage === 'login';

  return (
    <div className="app">
      {!isAuthPage && (
        <Navbar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          showProfile={showProfile}
          setShowProfile={setShowProfile}
          farmerProfile={farmerProfile}
          setFarmerProfile={setFarmerProfile}
          authUser={user}
          onLogout={logout}
          language={language}
          setLanguage={setLanguage}
        />
      )}

      <main className="main-content">
        {renderPage()}
      </main>

      {!isAuthPage && <Footer />}
      {!isAuthPage && (
        <Chatbot 
          farmerProfile={farmerProfile} 
          language={language} 
          navigate={setCurrentPage} 
        />
      )}
    </div>
  );
};

export default App;