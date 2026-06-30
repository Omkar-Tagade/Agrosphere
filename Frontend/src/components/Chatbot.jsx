import React, { useState, useEffect, useRef } from 'react';
import API from '../utils/api';
import './chatbot.css';

const Chatbot = ({ farmerProfile, language = 'EN', navigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const t = {
    EN: {
      title: "Agrosphere Assistant",
      greeting: "Hello! I'm your Agrosphere Assistant. How can I help you today?",
      placeholder: "Ask about schemes, mandi rates, or weather...",
      send: "Send",
      navProfile: "Opening Profile page...",
      navMandi: "Opening Mandi Rates section...",
      navSchemes: "Opening Schemes page...",
      navContact: "Opening Contact section...",
      navWeather: "Opening Weather section (Dashboard)..."
    },
    MR: {
      title: "अ‍ॅग्रोस्फीअर सहाय्यक",
      greeting: "नमस्कार! मी तुमचा अ‍ॅग्रोस्फीअर सहाय्यक आहे. मी आज तुमची कशी मदत करू?",
      placeholder: "योजना, मंडी दर किंवा हवामानाबद्दल विचारा...",
      send: "पाठवा",
      navProfile: "प्रोफाइल पृष्ठ उघडत आहे...",
      navMandi: "मंडी दर विभाग उघडत आहे...",
      navSchemes: "योजना पृष्ठ उघडत आहे...",
      navContact: "संपर्क विभाग उघडत आहे...",
      navWeather: "हवामान विभाग (डॅशबोर्ड) उघडत आहे..."
    }
  };

  const ui = t[language] || t.EN;

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ sender: 'bot', text: ui.greeting }]);
    }
  }, [language, ui.greeting]);

  // Auto-scroll
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    console.log("User message:", userMsg);
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    const lowerMsg = userMsg.toLowerCase();
    
    // Website Navigation Assistant (Keyword Interception)
    if (lowerMsg.includes('profile') || lowerMsg.includes('प्रोफाइल')) {
       console.log("Navigation action: profile");
       setMessages(prev => [...prev, { sender: 'bot', text: ui.navProfile }]);
       setIsLoading(false);
       navigate('profile');
       return;
    }
    if (lowerMsg.includes('mandi') || lowerMsg.includes('मंडी') || lowerMsg.includes('market')) {
       console.log("Navigation action: dashboard (mandi)");
       setMessages(prev => [...prev, { sender: 'bot', text: ui.navMandi }]);
       setIsLoading(false);
       navigate('home');
       return;
    }
    if (lowerMsg.includes('scheme') || lowerMsg.includes('योजना')) {
       console.log("Navigation action: schemes");
       setMessages(prev => [...prev, { sender: 'bot', text: ui.navSchemes }]);
       setIsLoading(false);
       navigate('schemes');
       return;
    }
    if (lowerMsg.includes('contact') || lowerMsg.includes('संपर्क')) {
       console.log("Navigation action: contact");
       setMessages(prev => [...prev, { sender: 'bot', text: ui.navContact }]);
       setIsLoading(false);
       navigate('contact');
       return;
    }
    if (lowerMsg.includes('weather') || lowerMsg.includes('हवामान') || lowerMsg.includes('rain')) {
       console.log("Navigation action: dashboard (weather)");
       setMessages(prev => [...prev, { sender: 'bot', text: ui.navWeather }]);
       setIsLoading(false);
       navigate('home');
       return;
    }

    try {
      console.log("API request: Sending to Gemini directly");
      
      const systemPrompt = `You are the AI Farmer Assistant for the 'Agrosphere' web application. Your sole purpose is to help farmers navigate the website, explain government schemes, assist with profile completion, provide mandi rates insights, and explain weather data. DO NOT answer questions unrelated to agriculture or the Agrosphere app. Politely decline and redirect to farming/Agrosphere topics. Please respond in ${language === 'MR' ? 'Marathi' : 'English'}.
      
The user's current context is:
- Name: ${farmerProfile?.name || 'Unknown'}
- State: ${farmerProfile?.state || 'Unknown'}
- Crop: ${farmerProfile?.cropType || 'Unknown'}
- Land Size: ${farmerProfile?.landSize || 'Unknown'} acres
- Income: ₹${farmerProfile?.income || 'Unknown'}
- Category: ${farmerProfile?.category || 'Unknown'}
Personalize your advice based on this profile context whenever relevant.

User Question: ${userMsg}`;

      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API key is not configured");
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }]
        })
      });

      const data = await response.json();
      console.log("API response:", data);
      
      if (data && data.candidates && data.candidates.length > 0) {
         const replyText = data.candidates[0].content.parts[0].text;
         setMessages(prev => [...prev, { sender: 'bot', text: replyText }]);
      } else {
         throw new Error("Invalid response format");
      }
    } catch (err) {
      console.error('Gemini error:', err);
      // Fallback response required by user
      const fallbackMsg = language === 'EN' 
        ? "AI service is temporarily unavailable. I can still help you navigate Agrosphere. Try: Profile, Schemes, Mandi Rates, Weather." 
        : "एआय सेवा तात्पुरती अनुपलब्ध आहे. मी अजूनही तुम्हाला अ‍ॅग्रोस्फीअर नेव्हिगेट करण्यास मदत करू शकतो. प्रयत्न करा: प्रोफाइल, योजना, मंडी दर, हवामान.";
      setMessages(prev => [...prev, { sender: 'bot', text: fallbackMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      {/* Floating Button */}
      <button className="chatbot-toggle-btn" onClick={toggleChat} aria-label="Toggle chat">
        {isOpen ? '✕' : <img src="https://cdn-icons-png.flaticon.com/512/8649/8649645.png" alt="bot" style={{width: '32px', filter: 'brightness(0) invert(1)'}} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3><img src="https://cdn-icons-png.flaticon.com/512/8649/8649645.png" alt="bot" style={{width: '24px', marginRight: '8px'}} /> {ui.title}</h3>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}>
                <div className="message-content">
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-message bot-message">
                <div className="message-content typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-area" onSubmit={handleSend}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={ui.placeholder}
              disabled={isLoading}
            />
            <button type="submit" disabled={!input.trim() || isLoading}>
              ➤
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
