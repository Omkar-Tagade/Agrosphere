import React from 'react';
import { Users, Award, TrendingUp, Smartphone, Search, FileText } from 'lucide-react';
import './About.css';

const t = {
  EN: {
    title: "About Agrosphere",
    missionTitle: "🌱 Our Mission",
    missionText: "Agrosphere is dedicated to bridging the digital divide for Indian farmers by simplifying access to government welfare schemes. By combining a user-friendly interface with an intelligent matching algorithm, we empower farmers to discover and benefit from subsidies, credits, and insurance schemes designed to improve their livelihoods.",
    workflowTitle: "📋 How to Use Agrosphere (Workflow)",
    step1Title: "1. Quick Login",
    step1Desc: "Register or log in securely using your 10-digit mobile number and password.",
    step2Title: "2. Setup Profile",
    step2Desc: "Enter your state, land size, crop types, age, income, and category to build your profile.",
    step3Title: "3. Explore Schemes",
    step3Desc: "Review schemes matching your profile automatically sorted into specific and national categories.",
    dashboardTitle: "📊 Farmer Success Dashboard",
    dashboardIntro: "Real-time statistics of farmers across India using Agrosphere to secure government scheme benefits.",
    statRegistered: "Farmers Registered",
    statRecommended: "Schemes Recommended",
    statSuccessRate: "Success Rate",
    statSubsidies: "Subsidies Claimed",
    chartStatesTitle: "📍 Top States by Active Farmers",
    chartCropsTitle: "🌾 Benefits Realized by Crop Type",
    positive: "Positive",
    testimonialsTitle: "💬 Real Farmer Success Stories",
    test1Name: "Ramesh Patil",
    test1Info: "Pune, Maharashtra • Sugarcane Farmer",
    test1Text: "\"Agrosphere recommended the State Equipment Subsidy scheme to me. The matching was so simple and accurate that I was able to buy a new drip irrigation system at a 50% discount!\"",
    test2Name: "Harpreet Singh",
    test2Info: "Amritsar, Punjab • Wheat Farmer",
    test2Text: "\"I was unaware of the new seed credit support scheme. Agrosphere showed me the scheme details and eligibility within seconds of setting up my profile. Extremely helpful!\""
  },
  MR: {
    title: "ॲग्रोस्फीअरबद्दल माहिती",
    missionTitle: "🌱 आमचे ध्येय",
    missionText: "ॲग्रोस्फीअर भारतीय शेतकऱ्यांसाठी डिजिटल दरी मिटवून आणि विविध सरकारी कल्याणकारी योजनांपर्यंत पोहचणे सोपे करण्यासाठी समर्पित आहे. वापरकर्त्यासाठी सुलभ इंटरफेस आणि बुद्धिमान जुळणी अल्गोरिदमद्वारे आम्ही शेतकऱ्यांना विविध अनुदान, कर्ज आणि विमा योजना शोधण्यास सक्षम करतो जेणेकरून त्यांचे जीवनमान सुधारेल.",
    workflowTitle: "📋 ॲग्रोस्फीअर कसे वापरावे (कार्यप्रवाह)",
    step1Title: "१. सुलभ लॉगिन",
    step1Desc: "तुमचा १०-अंकी मोबाईल क्रमांक आणि पासवर्ड वापरून सुरक्षितपणे नोंदणी किंवा लॉगिन करा.",
    step2Title: "२. प्रोफाइल सेट करा",
    step2Desc: "प्रोफाइल तयार करण्यासाठी तुमचे राज्य, जमिनीचा आकार, पिकाचा प्रकार, वय, उत्पन्न आणि प्रवर्ग प्रविष्ट करा.",
    step3Title: "३. योजना शोधा",
    step3Desc: "तुमच्या प्रोफाइलशी जुळणाऱ्या योजनांचे पुनरावलोकन करा ज्या स्वयंचलितपणे वर्गीकृत केलेल्या असतात.",
    dashboardTitle: "📊 शेतकरी यश डॅशबोर्ड",
    dashboardIntro: "सरकारी योजनांचे फायदे मिळवण्यासाठी संपूर्ण भारतात ॲग्रोस्फीअर वापरणाऱ्या शेतकऱ्यांची वास्तविक आकडेवारी.",
    statRegistered: "नोंदणीकृत शेतकरी",
    statRecommended: "शिफारस केलेल्या योजना",
    statSuccessRate: "यशस्वी दर",
    statSubsidies: "मिळवलेले एकूण अनुदान",
    chartStatesTitle: "📍 सक्रिय शेतकरी असलेले अव्वल राज्य",
    chartCropsTitle: "🌾 पिकाच्या प्रकारानुसार मिळालेले फायदे",
    positive: "सकारात्मक",
    testimonialsTitle: "💬 शेतकऱ्यांच्या वास्तविक यशोगाथा",
    test1Name: "रमेश पाटील",
    test1Info: "पुणे, महाराष्ट्र • ऊस उत्पादक शेतकरी",
    test1Text: "\"ॲग्रोस्फीअरने मला राज्य कृषी अवजारे अनुदान योजनेची शिफारस केली. जुळणी इतकी सोपी आणि अचूक होती की मी ५०% सवलतीत नवीन ठिबक सिंचन संच खरेदी करू शकलो!\"",
    test2Name: "हरप्रीत सिंग",
    test2Info: "अमृतसर, पंजाब • गहू उत्पादक शेतकरी",
    test2Text: "\"मला नवीन बियाणे कर्ज सहाय्य योजनेबद्दल माहिती नव्हती. प्रोफाइल सेट केल्यानंतर काही सेकंदात ॲग्रोस्फीअरने मला योजनेची सविस्तर माहिती आणि पात्रता दाखवली. अत्यंत उपयुक्त!\""
  }
};

const AboutPage = ({ language = 'EN' }) => {
  const content = t[language] || t.EN;

  return (
    <div className="about-page">
      <div className="about-container">
        <h1 className="about-title">{content.title}</h1>
        
        {/* Mission Section */}
        <div className="about-section mission">
          <h2>{content.missionTitle}</h2>
          <p>{content.missionText}</p>
        </div>

        {/* Workflow Section */}
        <div className="about-section workflow-section">
          <h2>{content.workflowTitle}</h2>
          <div className="workflow">
            <div className="workflow-step">
              <div className="step-icon-wrapper">
                <Smartphone size={24} />
              </div>
              <h3>{content.step1Title}</h3>
              <p>{content.step1Desc}</p>
            </div>
            <div className="workflow-step">
              <div className="step-icon-wrapper">
                <Search size={24} />
              </div>
              <h3>{content.step2Title}</h3>
              <p>{content.step2Desc}</p>
            </div>
            <div className="workflow-step">
              <div className="step-icon-wrapper">
                <FileText size={24} />
              </div>
              <h3>{content.step3Title}</h3>
              <p>{content.step3Desc}</p>
            </div>
          </div>
        </div>


        {/* Farmer Testimonials */}
        <div className="about-section testimonials-section">
          <h2>{content.testimonialsTitle}</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar-dummy">R</div>
                <div>
                  <h4>{content.test1Name}</h4>
                  <p>{content.test1Info}</p>
                </div>
              </div>
              <p className="testimonial-text">{content.test1Text}</p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar-dummy">H</div>
                <div>
                  <h4>{content.test2Name}</h4>
                  <p>{content.test2Info}</p>
                </div>
              </div>
              <p className="testimonial-text">{content.test2Text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
