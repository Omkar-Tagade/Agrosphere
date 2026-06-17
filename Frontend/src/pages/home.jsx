import React, { useState, useEffect } from 'react';
import SchemeCard from '../components/schemecard';
import API from '../utils/api';
import './home.css';

const t = {
  EN: {
    heroTitle: "Empowering Farmers with Personalized Schemes",
    heroSubtitle: "Get AI-powered scheme recommendations based on your crop type, state, and land size.",
    heroButton: "Find Your Schemes →",
    dashboardTitle: "🌾 Agriculture Dashboard",
    ratesTitle: "📈 Daily Mandi Rates (Market Prices)",
    rateWheat: "Wheat (गहू)",
    rateRice: "Rice (तांदूळ)",
    rateSugarcane: "Sugarcane (ऊस)",
    advisoryTitle: "🌦️ Weather Advisory",
    advisoryText: "Light rainfall expected in next 2 days. Take necessary precautions to secure harvested crops.",
    howItHelps: "How Agrosphere Helps You",
    feat1Title: "Personalized Matching",
    feat1Desc: "Matches your state, land size, and crop types with matching central & state schemes.",
    feat2Title: "Smart AI Search",
    feat2Desc: "Uses advanced classification algorithms to estimate eligibility probabilities.",
    feat3Title: "Direct Portals",
    feat3Desc: "Provides direct verified official application links and lists required documents.",
    recoSectionTitle: "Recommended Government Schemes For You",
    recoSectionSubtitle: "AI-powered custom recommendations based on your profile details",
    recoLoading: "Analyzing your profile and matching schemes...",
    recoNoSchemes: "No recommendations found. Please ensure your profile is fully filled out."
  },
  MR: {
    heroTitle: "शेतकऱ्यांसाठी वैयक्तिकृत सरकारी योजना",
    heroSubtitle: "तुमचे पीक, राज्य आणि शेत जमिनीच्या आधारे एआय-आधारित सरकारी योजनांची माहिती मिळवा.",
    heroButton: "तुमच्या योजना शोधा →",
    dashboardTitle: "🌾 कृषी सल्ला व बाजार भाव डॅशबोर्ड",
    ratesTitle: "📈 दैनिक बाजार भाव (मंडी दर)",
    rateWheat: "गहू",
    rateRice: "तांदूळ",
    rateSugarcane: "ऊस",
    advisoryTitle: "🌦️ हवामान सल्ला",
    advisoryText: "पुढील २ दिवसांत हलका पाऊस पडण्याची शक्यता आहे. कापणी केलेले पीक सुरक्षित ठेवण्याची दक्षता घ्यावी.",
    howItHelps: "अ‍ॅग्रोस्फीअर तुम्हाला कशी मदत करते",
    feat1Title: "वैयक्तिकृत जुळणी",
    feat1Desc: "तुमचे राज्य, जमिनीचा आकार आणि पिकांच्या प्रकारानुसार योग्य सरकारी योजनांची यादी.",
    feat2Title: "स्मार्ट एआय शोध",
    feat2Desc: "तुमच्या पात्रतेची संभाव्यता तपासण्यासाठी प्रगत वर्गीकरण अल्गोरिदमचा वापर.",
    feat3Title: "थेट अर्ज सोय",
    feat3Desc: "कागदपत्रांच्या यादीसह अधिकृत सरकारी पोर्टलवर थेट अर्ज करण्यासाठी लिंक.",
    recoSectionTitle: "तुमच्यासाठी शिफारस केलेल्या सरकारी योजना",
    recoSectionSubtitle: "तुमच्या शेतकरी प्रोफाइलवर आधारित एआय-संचलित योजना",
    recoLoading: "तुमच्या प्रोफाइलचे विश्लेषण आणि योजना शोधत आहे...",
    recoNoSchemes: "कोणतीही शिफारस केलेली योजना सापडली नाही. तुमची प्रोफाइल पूर्ण असल्याची खात्री करा."
  }
};

const stateCoordinates = {
  "Andhra Pradesh": { lat: 15.9129, lon: 79.7400 },
  "Arunachal Pradesh": { lat: 28.2180, lon: 94.7278 },
  "Assam": { lat: 26.2006, lon: 92.9376 },
  "Bihar": { lat: 25.0961, lon: 85.3131 },
  "Chhattisgarh": { lat: 21.2787, lon: 81.8661 },
  "Goa": { lat: 15.2993, lon: 74.1240 },
  "Gujarat": { lat: 22.2587, lon: 71.1924 },
  "Haryana": { lat: 29.0588, lon: 76.0856 },
  "Himachal Pradesh": { lat: 31.1048, lon: 77.1665 },
  "Jharkhand": { lat: 23.6102, lon: 85.2799 },
  "Karnataka": { lat: 15.3173, lon: 75.7139 },
  "Kerala": { lat: 10.8505, lon: 76.2711 },
  "Madhya Pradesh": { lat: 22.9734, lon: 78.6569 },
  "Maharashtra": { lat: 19.7515, lon: 75.7139 },
  "Manipur": { lat: 24.6637, lon: 93.9063 },
  "Meghalaya": { lat: 25.4670, lon: 91.3662 },
  "Mizoram": { lat: 23.1645, lon: 92.9376 },
  "Nagaland": { lat: 26.1584, lon: 94.5624 },
  "Odisha": { lat: 20.9517, lon: 85.0985 },
  "Punjab": { lat: 31.1471, lon: 75.3412 },
  "Rajasthan": { lat: 27.0238, lon: 74.2179 },
  "Sikkim": { lat: 27.5330, lon: 88.5122 },
  "Tamil Nadu": { lat: 11.1271, lon: 78.6569 },
  "Telangana": { lat: 18.1124, lon: 79.0193 },
  "Tripura": { lat: 23.9408, lon: 91.9882 },
  "Uttar Pradesh": { lat: 26.8467, lon: 80.9462 },
  "Uttarakhand": { lat: 30.0668, lon: 79.0193 },
  "West Bengal": { lat: 22.9868, lon: 87.8550 }
};

const getWeatherIconAndDesc = (code, language) => {
  if (code === 0) return { icon: "☀️", desc: language === 'EN' ? "Clear sky" : "स्वच्छ आकाश" };
  if (code >= 1 && code <= 3) return { icon: "⛅", desc: language === 'EN' ? "Partly cloudy" : "अंशतः ढगाळ" };
  if (code === 45 || code === 48) return { icon: "🌫️", desc: language === 'EN' ? "Fog" : "धुके" };
  if (code >= 51 && code <= 55) return { icon: "🌧️", desc: language === 'EN' ? "Drizzle" : "रिमझिम पाऊस" };
  if (code >= 61 && code <= 65) return { icon: "🌧️", desc: language === 'EN' ? "Rain" : "पाऊस" };
  if (code >= 71 && code <= 75) return { icon: "❄️", desc: language === 'EN' ? "Snow" : "बर्फवृष्टी" };
  if (code >= 95) return { icon: "⛈️", desc: language === 'EN' ? "Thunderstorm" : "वादळी पाऊस" };
  return { icon: "☁️", desc: language === 'EN' ? "Cloudy" : "ढगाळ" };
};

const getDummyMandiRates = () => {
  const date = new Date().toLocaleDateString('en-GB');
  return [
    { commodity: 'Wheat', market: 'Local Market', min_price: 2400, max_price: 2450, modal_price: 2425, update_date: date },
    { commodity: 'Rice', market: 'Local Market', min_price: 3100, max_price: 3250, modal_price: 3180, update_date: date },
    { commodity: 'Sugarcane', market: 'Local Market', min_price: 3200, max_price: 3300, modal_price: 3250, update_date: date },
    { commodity: 'Cotton', market: 'Local Market', min_price: 6800, max_price: 7200, modal_price: 7050, update_date: date }
  ];
};

import { fetchReliableMandiRates } from '../utils/mandiService';

const HomePage = ({ setCurrentPage, language = 'EN', farmerProfile }) => {
  const content = t[language] || t.EN;
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Live Weather State
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  // Live Mandi Rates State
  const [mandiRates, setMandiRates] = useState([]);
  const [mandiLoading, setMandiLoading] = useState(true);
  const [searchCrop, setSearchCrop] = useState('');
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    // 1. Fetch Weather
    const fetchWeather = async () => {
      setWeatherLoading(true);
      try {
        let lat = 19.7515; // default Maharashtra
        let lon = 75.7139;
        
        if (farmerProfile?.state && stateCoordinates[farmerProfile.state]) {
          lat = stateCoordinates[farmerProfile.state].lat;
          lon = stateCoordinates[farmerProfile.state].lon;
        }

        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`);
        const data = await res.json();
        
        if (data && data.current) {
          const wInfo = getWeatherIconAndDesc(data.current.weather_code, language);
          setWeather({
            temp: data.current.temperature_2m,
            humidity: data.current.relative_humidity_2m,
            windSpeed: data.current.wind_speed_10m,
            ...wInfo
          });
        }
      } catch (err) {
        console.error("Error fetching weather:", err);
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchWeather();
  }, [farmerProfile?.state, language]);

  // Mandi API Effect with Debounce
  useEffect(() => {
    const fetchMandiData = async () => {
      setMandiLoading(true);
      try {
        const response = await fetchReliableMandiRates(searchCrop);
        setMandiRates(response.data || []);
        setIsFallback(response.isFallback);
      } catch (err) {
        console.error("Error fetching Mandi rates:", err);
        setMandiRates([]);
      } finally {
        setMandiLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchMandiData();
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [searchCrop]);

  // Ensure default crops are shown when no search query
  const defaultCrops = ['Wheat', 'Rice', 'Sugarcane', 'Cotton', 'Maize', 'Paddy'];
  const finalDisplayRates = searchCrop.trim().length > 0
    ? mandiRates
    : mandiRates.filter(rate => defaultCrops.some(c => rate.commodity.toLowerCase().includes(c.toLowerCase()))).slice(0, 4);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">{content.heroTitle}</h1>
          <p className="hero-subtitle">{content.heroSubtitle}</p>
          <button
            onClick={() => setCurrentPage('schemes')}
            className="hero-button"
          >
            {content.heroButton}
          </button>
        </div>
      </div>

      {/* Mandi Rates & Weather Widgets */}
      <div className="dashboard-widgets">
        <div className="widgets-container">
          
          {/* Weather Advisory Widget */}
          <div className="widget-card weather-widget">
            <h3>{content.advisoryTitle} <span style={{fontSize: '1rem', color: '#666', fontWeight: 'normal'}}>({farmerProfile?.state || 'Maharashtra'})</span></h3>
            <div className="weather-content" style={{ marginTop: '1rem' }}>
              {weatherLoading ? (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>Loading weather...</div>
              ) : weather ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ textAlign: 'center', background: '#f8faf9', padding: '1rem', borderRadius: '8px' }}>
                    <div style={{ fontSize: '3rem' }}>{weather.icon}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginTop: '0.5rem', color: '#2c3e50' }}>{weather.temp}°C</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>{weather.desc}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', background: '#f8faf9', padding: '1rem', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#666' }}>💧 {language === 'EN' ? 'Humidity' : 'आर्द्रता'}</span>
                      <span style={{ fontWeight: 'bold' }}>{weather.humidity}%</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                      <span style={{ color: '#666' }}>🌬️ {language === 'EN' ? 'Wind' : 'वारा'}</span>
                      <span style={{ fontWeight: 'bold' }}>{weather.windSpeed} km/h</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#e74c3c' }}>Failed to load weather data</div>
              )}
            </div>
          </div>

          {/* Mandi Rates Widget */}
          <div className="widget-card mandi-widget">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3>{content.ratesTitle}</h3>
            </div>
            
            <input 
              type="text" 
              placeholder={language === 'EN' ? "Search any crop (e.g., Wheat, Onion, Soybean)..." : "कोणतेही पीक शोधा (उदा. गहू, कांदा, सोयाबीन)..."}
              value={searchCrop}
              onChange={(e) => setSearchCrop(e.target.value)}
              style={{ width: '100%', padding: '0.6rem 1rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.95rem' }}
            />

            {isFallback && searchCrop.trim().length > 0 && !mandiLoading && (
              <div style={{ marginBottom: '1rem', padding: '0.75rem', backgroundColor: '#fff3cd', color: '#856404', borderRadius: '6px', fontSize: '0.9rem', border: '1px solid #ffeeba' }}>
                {language === 'EN' 
                  ? `We couldn't find exact match for "${searchCrop}". Here are some similar crops:`
                  : `आम्हाला "${searchCrop}" साठी अचूक माहिती मिळाली नाही. येथे काही समान पिके आहेत:`}
              </div>
            )}

            <div className="mandi-grid" style={{ maxHeight: '350px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {mandiLoading ? (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#666', gridColumn: '1 / -1' }}>Loading live rates...</div>
              ) : finalDisplayRates.length > 0 ? (
                finalDisplayRates.map((rate, idx) => (
                  <div className="mandi-item" key={idx} style={{ background: '#f8faf9', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                    <div className="mandi-name" style={{ fontWeight: 'bold', color: '#2E8B57', fontSize: '1.05rem' }}>{rate.commodity}</div>
                    <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.4rem' }}>{rate.market}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                      <span style={{ color: '#e74c3c' }}>Min: ₹{rate.min_price}</span>
                      <span style={{ color: '#27ae60' }}>Max: ₹{rate.max_price}</span>
                    </div>
                    <div className="mandi-price" style={{ fontSize: '1.1rem', fontWeight: 'bold', marginTop: '0.4rem', color: '#333' }}>
                      ₹{rate.modal_price} <span className="mandi-unit" style={{ fontSize: '0.8rem', color: '#666', fontWeight: 'normal' }}>/ Quintal</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#999', marginTop: '0.4rem', textAlign: 'right' }}>Updated: {rate.update_date || new Date().toLocaleDateString('en-GB')}</div>
                  </div>
                ))
              ) : (
                <div style={{ padding: '1rem', textAlign: 'center', color: '#666', gridColumn: '1 / -1' }}>
                   {language === 'EN' ? "No crops found. Try searching for something else." : "कोणतेही पीक सापडले नाही. कृपया दुसरे काहीतरी शोधून पहा."}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* How it helps section */}
      <div className="features-section">
        <div className="features-container">
          <h2 className="features-title">{content.howItHelps}</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3 className="feature-title">{content.feat1Title}</h3>
              <p className="feature-description">{content.feat1Desc}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">{content.feat2Title}</h3>
              <p className="feature-description">{content.feat2Desc}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3 className="feature-title">{content.feat3Title}</h3>
              <p className="feature-description">{content.feat3Desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
