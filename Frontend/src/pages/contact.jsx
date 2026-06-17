import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import './contact.css';

const t = {
  EN: {
    title: "Contact Us",
    subtitle: "Have questions or feedback? We'd love to hear from you!",
    nameLabel: "Name *",
    namePlaceholder: "Your name",
    emailLabel: "Email *",
    emailPlaceholder: "your.email@example.com",
    messageLabel: "Message *",
    messagePlaceholder: "Your message...",
    submitBtn: "Send Message",
    successMsg: "Message sent successfully! We will get back to you soon."
  },
  MR: {
    title: "आमच्याशी संपर्क साधा",
    subtitle: "काही शंका किंवा अभिप्राय आहेत? आम्हाला तुमच्याकडून ऐकायला आवडेल!",
    nameLabel: "नाव *",
    namePlaceholder: "तुमचे नाव",
    emailLabel: "ईमेल *",
    emailPlaceholder: "your.email@example.com",
    messageLabel: "संदेश *",
    messagePlaceholder: "तुमचा संदेश...",
    submitBtn: "संदेश पाठवा",
    successMsg: "संदेश यशस्वीरित्या पाठवला गेला! आम्ही लवकरच तुमच्याशी संपर्क साधू."
  }
};

const ContactPage = ({ language = 'EN' }) => {
  const content = t[language] || t.EN;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(content.successMsg);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="contact-title">{content.title}</h1>
        <p className="contact-subtitle">
          {content.subtitle}
        </p>

        <div className="contact-form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{content.nameLabel}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={content.namePlaceholder}
              />
            </div>

            <div className="form-group">
              <label>{content.emailLabel}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder={content.emailPlaceholder}
              />
            </div>

            <div className="form-group">
              <label>{content.messageLabel}</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder={content.messagePlaceholder}
              />
            </div>

            <button
              type="submit"
              className="submit-button"
            >
              {content.submitBtn}
            </button>
          </form>
        </div>

        <div className="contact-info">
          <div className="contact-info-item">
            <Mail size={20} />
            <span>support@agrosphere.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;