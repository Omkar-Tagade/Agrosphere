import React, { useState, useEffect } from 'react';
import './schemecard.css';

// Translation map for database schemes
const schemeTranslations = {
  // 1. PM Kisan
  "Pradhan Mantri Kisan Samman Nidhi": {
    title: "पंतप्रधान किसान सन्मान निधी (PM-KISAN)",
    description: "सर्व जमीनधारक शेतकरी कुटुंबांना शेती आणि घरगुती गरजांसाठी वार्षिक ६,००० रुपयांचे थेट उत्पन्न सहाय्य दिले जाते.",
    eligibility: "स्वतःची शेतीयोग्य जमीन असलेले शेतकरी कुटुंबे (उच्च उत्पन्न गट वगळून)",
    benefits: "वार्षिक ₹६,००० (₹२,००० चे ३ हप्ते थेट बँक खात्यात)",
    documents_required: "आधार कार्ड, जमिनीचा ७/१२ उतारा, बँक पासबुक, मोबाईल क्रमांक"
  },
  "PMKISAN": {
    title: "पंतप्रधान किसान सन्मान निधी (PM-KISAN)",
    description: "सर्व जमीनधारक शेतकरी कुटुंबांना शेती आणि घरगुती गरजांसाठी वार्षिक ६,००० रुपयांचे थेट उत्पन्न सहाय्य दिले जाते.",
    eligibility: "स्वतःची शेतीयोग्य जमीन असलेले शेतकरी कुटुंबे (उच्च उत्पन्न गट वगळून)",
    benefits: "वार्षिक ₹६,००० (₹२,००० चे ३ हप्ते थेट बँक खात्यात)",
    documents_required: "आधार कार्ड, जमिनीचा ७/१२ उतारा, बँक पासबुक, मोबाईल क्रमांक"
  },
  // 2. PMFBY
  "Pradhan Mantri Fasal Bima Yojana": {
    title: "पंतप्रधान पीक विमा योजना (PMFBY)",
    description: "नैसर्गिक आपत्ती, कीड आणि रोगांमुळे पिकांचे नुकसान झाल्यास शेतकऱ्यांना आर्थिक मदत आणि विमा संरक्षण देणे.",
    eligibility: "अधिसूचित पिके घेणारे आणि विमा काढणारे शेतकरी",
    benefits: "प्रतिकूल हवामानात पीक नुकसानीसाठी संपूर्ण विमा संरक्षण आणि भरपाई",
    documents_required: "आधार कार्ड, जमीन ७/१२ उतारा, बँक खाते पासबुक, पीक पेरा स्वयंघोषणा पत्र"
  },
  "PMFBY": {
    title: "पंतप्रधान पीक विमा योजना (PMFBY)",
    description: "नैसर्गिक आपत्ती, कीड आणि रोगांमुळे पिकांचे नुकसान झाल्यास शेतकऱ्यांना आर्थिक मदत आणि विमा संरक्षण देणे.",
    eligibility: "अधिसूचित पिके घेणारे आणि विमा काढणारे शेतकरी",
    benefits: "प्रतिकूल हवामानात पीक नुकसानीसाठी संपूर्ण विमा संरक्षण आणि भरपाई",
    documents_required: "आधार कार्ड, जमीन ७/१२ उतारा, बँक खाते पासबुक, पीक पेरा स्वयंघोषणा पत्र"
  },
  // 3. Soil Health Card
  "Soil Health Card Scheme": {
    title: "मृदा आरोग्य पत्रिका योजना (SHC)",
    description: "पिकांच्या चांगल्या उत्पादनासाठी मातीची तपासणी करून खतांच्या योग्य वापराविषयी शिफारसी देणे.",
    eligibility: "सर्व शेतकरी",
    benefits: "मोफत माती तपासणी आणि रासायनिक व सेंद्रिय खतांच्या वापराचे सविस्तर मार्गदर्शन",
    documents_required: "आधार कार्ड, शेत जमिनीचा नमुना तपशील"
  },
  "SHC": {
    title: "मृदा आरोग्य पत्रिका योजना (SHC)",
    description: "पिकांच्या चांगल्या उत्पादनासाठी मातीची तपासणी करून खतांच्या योग्य वापराविषयी शिफारसी देणे.",
    eligibility: "सर्व शेतकरी",
    benefits: "मोफत माती तपासणी आणि रासायनिक व सेंद्रिय खतांच्या वापराचे सविस्तर मार्गदर्शन",
    documents_required: "आधार कार्ड, शेत जमिनीचा नमुना तपशील"
  },
  // 4. KCC
  "Kisan Credit Card Scheme": {
    title: "किसान क्रेडिट कार्ड योजना (KCC)",
    description: "शेतकऱ्यांना शेती, पीक लागवड, कापणी आणि इतर खर्चासाठी अत्यंत कमी व्याजदरात कर्ज उपलब्ध करून देणे.",
    eligibility: "सर्व शेतकरी, अल्पभूधारक, शेतमजूर आणि भाडेकरू शेतकरी",
    benefits: "₹३ लाखांपर्यंतचे खेळते भांडवल कर्ज (४% सवलतीच्या व्याजदरासह)",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, पॅन कार्ड, बँक खाते विवरण"
  },
  "KCC": {
    title: "किसान क्रेडिट कार्ड योजना (KCC)",
    description: "शेतकऱ्यांना शेती, पीक लागवड, कापणी आणि इतर खर्चासाठी अत्यंत कमी व्याजदरात कर्ज उपलब्ध करून देणे.",
    eligibility: "सर्व शेतकरी, अल्पभूधारक, शेतमजूर आणि भाडेकरू शेतकरी",
    benefits: "₹३ लाखांपर्यंतचे खेळते भांडवल कर्ज (४% सवलतीच्या व्याजदरासह)",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, पॅन कार्ड, बँक खाते विवरण"
  },
  // 5. PKVY
  "Paramparagat Krishi Vikas Yojana": {
    title: "परंपरागत कृषी विकास योजना (PKVY)",
    description: "सेंद्रिय शेतीला चालना देण्यासाठी आणि रासायनिक खतांचा वापर कमी करण्यासाठी क्लस्टर (गट) पद्धतीद्वारे अर्थसहाय्य देणे.",
    eligibility: "सेंद्रिय शेती करणारे किंवा करू इच्छिणारे शेतकरी गट",
    benefits: "सेंद्रिय खते, बियाणे आणि लागवडीच्या साहित्यासाठी प्रति एकर आर्थिक मदत",
    documents_required: "आधार कार्ड, जमीन धारणा दाखला, शेतकरी गटाची नोंदणी माहिती"
  },
  "PKVY": {
    title: "परंपरागत कृषी विकास योजना (PKVY)",
    description: "सेंद्रिय शेतीला चालना देण्यासाठी आणि रासायनिक खतांचा वापर कमी करण्यासाठी क्लस्टर (गट) पद्धतीद्वारे अर्थसहाय्य देणे.",
    eligibility: "सेंद्रिय शेती करणारे किंवा करू इच्छिणारे शेतकरी गट",
    benefits: "सेंद्रिय खते, बियाणे आणि लागवडीच्या साहित्यासाठी प्रति एकर आर्थिक मदत",
    documents_required: "आधार कार्ड, जमीन धारणा दाखला, शेतकरी गटाची नोंदणी माहिती"
  },
  // 6. NFSM
  "National Food Security Mission": {
    title: "राष्ट्रीय अन्न सुरक्षा अभियान (NFSM)",
    description: "तांदूळ, गहू, कडधान्ये आणि भरडधान्यांचे उत्पादन वाढवण्यासाठी शेतकर्‍यांना बियाणे आणि तंत्रज्ञानाचे सहाय्य पुरवणे.",
    eligibility: "अन्नधान्य पिके घेणारे शेतकरी",
    benefits: "उच्च दर्जाचे बियाणे, सूक्ष्म पोषक घटक आणि कृषी अवजारांवर विशेष अनुदान",
    documents_required: "आधार कार्ड, ७/१२ उतारा, बँक तपशील"
  },
  "NFSM": {
    title: "राष्ट्रीय अन्न सुरक्षा अभियान (NFSM)",
    description: "तांदूळ, गहू, कडधान्ये आणि भरडधान्यांचे उत्पादन वाढवण्यासाठी शेतकर्‍यांना बियाणे आणि तंत्रज्ञानाचे सहाय्य पुरवणे.",
    eligibility: "अन्नधान्य पिके घेणारे शेतकरी",
    benefits: "उच्च दर्जाचे बियाणे, सूक्ष्म पोषक घटक आणि कृषी अवजारांवर विशेष अनुदान",
    documents_required: "आधार कार्ड, ७/१२ उतारा, बँक तपशील"
  },
  // 7. MIDH
  "Mission for Integrated Development of Horticulture": {
    title: "एकात्मिक फलोत्पादन विकास अभियान (MIDH)",
    description: "फळे, भाजीपाला, फुले, मसाल्याचे पदार्थ आणि औषधी वनस्पतींच्या लागवडीला व आधुनिक पायाभूत सुविधांना चालना देणे.",
    eligibility: "फलोत्पादन किंवा बागायतदार शेतकरी",
    benefits: "दर्जेदार रोपे, हरितगृह, कोल्ड स्टोरेज आणि पॅक हाऊससाठी ५०% पर्यंत अनुदान",
    documents_required: "आधार कार्ड, शेत जमिनीचा उतारा, बँक पासबुक, फलोत्पादन लागवड दाखला"
  },
  "MIDH": {
    title: "एकात्मिक फलोत्पादन विकास अभियान (MIDH)",
    description: "फळे, भाजीपाला, फुले, मसाल्याचे पदार्थ आणि औषधी वनस्पतींच्या लागवडीला व आधुनिक पायाभूत सुविधांना चालना देणे.",
    eligibility: "फलोत्पादन किंवा बागायतदार शेतकरी",
    benefits: "दर्जेदार रोपे, हरितगृह, कोल्ड स्टोरेज आणि पॅक हाऊससाठी ५०% पर्यंत अनुदान",
    documents_required: "आधार कार्ड, शेत जमिनीचा उतारा, बँक पासबुक, फलोत्पादन लागवड दाखला"
  },
  // 8. PMKSY
  "Pradhan Mantri Krishi Sinchai Yojana": {
    title: "पंतप्रधान कृषी सिंचन योजना (PMKSY)",
    description: "पाण्याच्या कार्यक्षम वापरासाठी ठिबक सिंचन आणि तुषार सिंचन पद्धती बसवण्यास प्रोत्साहन देणे.",
    eligibility: "पाण्याची उपलब्धता असलेले आणि सिंचन यंत्रणा बसवू इच्छिणारे सर्व शेतकरी",
    benefits: "ठिबक आणि तुषार सिंचन संचावर ५५% ते ८०% पर्यंत शासकीय अनुदान",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, वीज बिल, कोटेशन"
  },
  "PMKSY": {
    title: "पंतप्रधान कृषी सिंचन योजना (PMKSY)",
    description: "पाण्याच्या कार्यक्षम वापरासाठी ठिबक सिंचन आणि तुषार सिंचन पद्धती बसवण्यास प्रोत्साहन देणे.",
    eligibility: "पाण्याची उपलब्धता असलेले आणि सिंचन यंत्रणा बसवू इच्छिणारे सर्व शेतकरी",
    benefits: "ठिबक आणि तुषार सिंचन संचावर ५५% ते ८०% पर्यंत शासकीय अनुदान",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, वीज बिल, कोटेशन"
  },
  // 9. SMAM
  "Sub-Mission on Agricultural Mechanization": {
    title: "कृषी यांत्रिकीकरण उप-अभियान (SMAM)",
    description: "मजुरांची टंचाई दूर करण्यासाठी आणि शेतीची कामे वेळेवर होण्यासाठी ट्रॅक्टर व इतर कृषी अवजारांच्या खरेदीवर सबसिडी देणे.",
    eligibility: "सर्व नोंदणीकृत शेतकरी (विशेषतः अल्प व अत्यल्प भूधारक)",
    benefits: "ट्रॅक्टर, रोटाव्हेटर, पॉवर टिलर इत्यादी उपकरणांच्या खरेदीवर ४०% ते ५०% पर्यंत अनुदान",
    documents_required: "आधार कार्ड, ७/१२ उतारा, बँक खाते, खरेदी करायच्या अवजाराचे कोटेशन"
  },
  "SMAM": {
    title: "कृषी यांत्रिकीकरण उप-अभियान (SMAM)",
    description: "मजुरांची टंचाई दूर करण्यासाठी आणि शेतीची कामे वेळेवर होण्यासाठी ट्रॅक्टर व इतर कृषी अवजारांच्या खरेदीवर सबसिडी देणे.",
    eligibility: "सर्व नोंदणीकृत शेतकरी (विशेषतः अल्प व अत्यल्प भूधारक)",
    benefits: "ट्रॅक्टर, रोटाव्हेटर, पॉवर टिलर इत्यादी उपकरणांच्या खरेदीवर ४०% ते ५०% पर्यंत अनुदान",
    documents_required: "आधार कार्ड, ७/१२ उतारा, बँक खाते, खरेदी करायच्या अवजाराचे कोटेशन"
  },
  // 10. PMFME
  "PM Formalisation of Micro Food Processing Enterprises": {
    title: "पंतप्रधान सूक्ष्म अन्न प्रक्रिया उद्योग योजना (PMFME)",
    description: "शेतीमालावर प्रक्रिया करणारे लहान गृहउद्योग आणि अन्न प्रक्रिया युनिट्स सुरू करण्यासाठी आर्थिक व तांत्रिक सहाय्य देणे.",
    eligibility: "वैयक्तिक उद्योजक, शेतकरी उत्पादक संस्था (FPO), स्वयंसहाय्यता बचत गट (SHG)",
    benefits: "बँक कर्जाशी जोडलेले ३५% पर्यंतचे भांडवली अनुदान (कमाल ₹१० लाखांपर्यंत)",
    documents_required: "आधार कार्ड, उद्योग आधार, बँक स्टेटमेंट, प्रकल्प अहवाल (Project Report)"
  },
  "PMFME": {
    title: "पंतप्रधान सूक्ष्म अन्न प्रक्रिया उद्योग योजना (PMFME)",
    description: "शेतीमालावर प्रक्रिया करणारे लहान गृहउद्योग आणि अन्न प्रक्रिया युनिट्स सुरू करण्यासाठी आर्थिक व तांत्रिक सहाय्य देणे.",
    eligibility: "वैयक्तिक उद्योजक, शेतकरी उत्पादक संस्था (FPO), स्वयंसहाय्यता बचत गट (SHG)",
    benefits: "बँक कर्जाशी जोडलेले ३५% पर्यंतचे भांडवली अनुदान (कमाल ₹१० लाखांपर्यंत)",
    documents_required: "आधार कार्ड, उद्योग आधार, बँक स्टेटमेंट, प्रकल्प अहवाल (Project Report)"
  },
  // 11. PMEGP
  "Prime Minister Employment Generation Programme": {
    title: "पंतप्रधान रोजगार निर्मिती कार्यक्रम (PMEGP)",
    description: "ग्रामीण आणि शहरी भागात नवीन स्वयंरोजगार प्रकल्प व सेवा उद्योग सुरू करण्यासाठी कर्ज आणि अनुदान मिळवणे.",
    eligibility: "१८ वर्षांवरील सर्व व्यक्ती, शेतकरी आणि उद्योजक (किमान ८ वी पास)",
    benefits: "एकूण प्रकल्प खर्चावर २५% ते ३५% पर्यंत अनुदान (सबसिडी) आणि सुलभ कर्ज",
    documents_required: "आधार कार्ड, शैक्षणिक पात्रता प्रमाणपत्र, प्रकल्प अहवाल, रहिवासी पुरावा"
  },
  "PMEGP": {
    title: "पंतप्रधान रोजगार निर्मिती कार्यक्रम (PMEGP)",
    description: "ग्रामीण आणि शहरी भागात नवीन स्वयंरोजगार प्रकल्प व सेवा उद्योग सुरू करण्यासाठी कर्ज आणि अनुदान मिळवणे.",
    eligibility: "१८ वर्षांवरील सर्व व्यक्ती, शेतकरी आणि उद्योजक (किमान ८ वी पास)",
    benefits: "एकूण प्रकल्प खर्चावर २५% ते ३५% पर्यंत अनुदान (सबसिडी) आणि सुलभ कर्ज",
    documents_required: "आधार कार्ड, शैक्षणिक पात्रता प्रमाणपत्र, प्रकल्प अहवाल, रहिवासी पुरावा"
  },
  // 12. NABARDRIDF
  "Rural Infrastructure Development Fund": {
    title: "नाबार्ड ग्रामीण पायाभूत सुविधा विकास निधी (RIDF)",
    description: "ग्रामीण भागात शेती, सिंचन आणि पायाभूत सुविधांचा विकास करण्यासाठी कमी व्याजदराचा पतपुरवठा करणे.",
    eligibility: "राज्य सरकार, कृषी विकास संस्था आणि सहकारी सोसायट्या",
    benefits: "सिंचन व ग्रामीण रस्ते निर्मिती प्रकल्पांसाठी नाबार्डकडून कमी दराने कर्ज",
    documents_required: "सविस्तर प्रकल्प प्रस्ताव आणि मंजुरी पत्रे"
  },
  "NABARDRIDF": {
    title: "नाबार्ड ग्रामीण पायाभूत सुविधा विकास निधी (RIDF)",
    description: "ग्रामीण भागात शेती, सिंचन आणि पायाभूत सुविधांचा विकास करण्यासाठी कमी व्याजदराचा पतपुरवठा करणे.",
    eligibility: "राज्य सरकार, कृषी विकास संस्था आणि सहकारी सोसायट्या",
    benefits: "सिंचन व ग्रामीण रस्ते निर्मिती प्रकल्पांसाठी नाबार्डकडून कमी दराने कर्ज",
    documents_required: "सविस्तर प्रकल्प प्रस्ताव आणि मंजुरी पत्रे"
  },
  // 13. ATMA
  "Agricultural Technology Management Agency": {
    title: "कृषी तंत्रज्ञान व्यवस्थापन यंत्रणा (ATMA)",
    description: "शेकऱ्यांना आधुनिक शेती तंत्रज्ञान, प्रशिक्षण, प्रात्यक्षिके आणि अभ्यास दौऱ्यांच्या माध्यमातून सक्षम करणे.",
    eligibility: "सर्व शेतकरी आणि शेतकरी गट (SHG/FIG)",
    benefits: "विनामूल्य शेती प्रशिक्षण, शेती क्षेत्रातील तज्ज्ञांचे मार्गदर्शन आणि आधुनिक तंत्रज्ञानाची माहिती",
    documents_required: "आधार कार्ड, शेतकरी नोंदणी फॉर्म"
  },
  "ATMA": {
    title: "कृषी तंत्रज्ञान व्यवस्थापन यंत्रणा (ATMA)",
    description: "शेकऱ्यांना आधुनिक शेती तंत्रज्ञान, प्रशिक्षण, प्रात्यक्षिके आणि अभ्यास दौऱ्यांच्या माध्यमातून सक्षम करणे.",
    eligibility: "सर्व शेतकरी आणि शेतकरी गट (SHG/FIG)",
    benefits: "विनामूल्य शेती प्रशिक्षण, शेती क्षेत्रातील तज्ज्ञांचे मार्गदर्शन आणि आधुनिक तंत्रज्ञानाची माहिती",
    documents_required: "आधार कार्ड, शेतकरी नोंदणी फॉर्म"
  },
  // 14. Sheti Talae (MS-SHETITL)
  "Sheti Talae (Farm Pond Scheme)": {
    title: "शेततळे योजना (Sheti Talae)",
    description: "सिंचनाची सोय करण्यासाठी आणि कोरडवाहू शेतीला पाणी पुरवण्यासाठी शेतात तळे बांधण्याकरिता महाराष्ट्र शासनाचे अनुदान.",
    eligibility: "महाराष्ट्रातील जमीनधारक शेतकरी (किमान ०.६० हेक्टर जमीन आवश्यक)",
    benefits: "शेततळ्याच्या खोदकामासाठी ₹५०,००० पर्यंतचे थेट अनुदान",
    documents_required: "आधार कार्ड, ७/१२ उतारा, ८-अ उतारा, बँक पासबुक, जागेचा नकाशा"
  },
  "MS-SHETITL": {
    title: "शेततळे योजना (Sheti Talae)",
    description: "सिंचनाची सोय करण्यासाठी आणि कोरडवाहू शेतीला पाणी पुरवण्यासाठी शेतात तळे बांधण्याकरिता महाराष्ट्र शासनाचे अनुदान.",
    eligibility: "महाराष्ट्रातील जमीनधारक शेतकरी (किमान ०.६० हेक्टर जमीन आवश्यक)",
    benefits: "शेततळ्याच्या खोदकामासाठी ₹५०,००० पर्यंतचे थेट अनुदान",
    documents_required: "आधार कार्ड, ७/१२ उतारा, ८-अ उतारा, बँक पासबुक, जागेचा नकाशा"
  },
  // 15. Krushi Yantrikaran (MS-KRUSHIYANT)
  "Krushi Yantrikaran Yojana": {
    title: "राज्य कृषी यांत्रिकीकरण योजना (महाराष्ट्र)",
    description: "राज्यातील शेतकऱ्यांना आधुनिक कृषी अवजारे खरेदी करण्यासाठी महाडीबीटी पोर्टलद्वारे अनुदान देणे.",
    eligibility: "महाराष्ट्रातील नोंदणीकृत शेतकरी (अल्प, भूधारक, महिला आणि मागासवर्गीयांना प्राधान्य)",
    benefits: "ट्रॅक्टर, रोटाव्हेटर, मळणी यंत्र इत्यादींवर ५०% पर्यंत अनुदान",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, पंसतीचे बिल कोटेशन, बँक पासबुक"
  },
  "MS-KRUSHIYANT": {
    title: "राज्य कृषी यांत्रिकीकरण योजना (महाराष्ट्र)",
    description: "राज्यातील शेतकऱ्यांना आधुनिक कृषी अवजारे खरेदी करण्यासाठी महाडीबीटी पोर्टलद्वारे अनुदान देणे.",
    eligibility: "महाराष्ट्रातील नोंदणीकृत शेतकरी (अल्प, भूधारक, महिला आणि मागासवर्गीयांना प्राधान्य)",
    benefits: "ट्रॅक्टर, रोटाव्हेटर, मळणी यंत्र इत्यादींवर ५०% पर्यंत अनुदान",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, पंसतीचे बिल कोटेशन, बँक पासबुक"
  },
  // 16. Magel Tyala Shet Tale (MS-MAGELTYA)
  "Magel Tyala Shet Tale Yojana": {
    title: "मागेल त्याला शेततळे योजना (महाराष्ट्र)",
    description: "दुष्काळग्रस्त आणि पाणी टंचाई असलेल्या भागात पाणी साठवण क्षमता वाढवण्यासाठी मागणीनुसार शेततळे बांधून देणे.",
    eligibility: "महाराष्ट्रातील पाणी टंचाई असलेल्या दुष्काळग्रस्त भागातील शेतकरी",
    benefits: "पात्र शेतकऱ्यांना शेततळे उभारणीसाठी निश्चित शासकीय नियमांनुसार १००% पर्यंत अनुदान साहाय्य",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, विहीर/कूपनलिका नसल्याचे प्रमाणपत्र, बँक पासबुक"
  },
  "MS-MAGELTYA": {
    title: "मागेल त्याला शेततळे योजना (महाराष्ट्र)",
    description: "दुष्काळग्रस्त आणि पाणी टंचाई असलेल्या भागात पाणी साठवण क्षमता वाढवण्यासाठी मागणीनुसार शेततळे बांधून देणे.",
    eligibility: "महाराष्ट्रातील पाणी टंचाई असलेल्या दुष्काळग्रस्त भागातील शेतकरी",
    benefits: "पात्र शेतकऱ्यांना शेततळे उभारणीसाठी निश्चित शासकीय नियमांनुसार १००% पर्यंत अनुदान साहाय्य",
    documents_required: "आधार कार्ड, ७/१२ व ८-अ उतारा, विहीर/कूपनलिका नसल्याचे प्रमाणपत्र, बँक पासबुक"
  },
  // 17. Krushi Sinchana (KA-KSRTC)
  "Krushi Sinchana Yojane": {
    title: "कृषी सिंचन योजना (कर्नाटक)",
    description: "कर्नाटक राज्यातील शेतकऱ्यांना पाण्याचा अपव्यय टाळण्यासाठी सूक्ष्म सिंचन पद्धती अवलंबण्यास प्रोत्साहित करणे.",
    eligibility: "कर्नाटक राज्यातील नोंदणीकृत शेतकरी",
    benefits: "ठिबक आणि तुषार सिंचन संच खरेदीवर शासकीय नियमांनुसार सबसिडी",
    documents_required: "आधार कार्ड, जमिनीचा ७/१२ उतारा, बँक पासबुक"
  },
  "KA-KSRTC": {
    title: "कृषी सिंचन योजना (कर्नाटक)",
    description: "कर्नाटक राज्यातील शेतकऱ्यांना पाण्याचा अपव्यय टाळण्यासाठी सूक्ष्म सिंचन पद्धती अवलंबण्यास प्रोत्साहित करणे.",
    eligibility: "कर्नाटक राज्यातील नोंदणीकृत शेतकरी",
    benefits: "ठिबक आणि तुषार सिंचन संच खरेदीवर शासकीय नियमांनुसार सबसिडी",
    documents_required: "आधार कार्ड, जमिनीचा ७/१२ उतारा, बँक पासबुक"
  },
  // 18. Raitha Mitra (KA-RM)
  "Raitha Mitra Scheme": {
    title: "रायता मित्र योजना (कर्नाटक)",
    description: "शेतकऱ्यांना दर्जेदार बियाणे, खते, कीटकनाशके आणि तांत्रिक माहिती रास्त दरात उपलब्ध करून देणे.",
    eligibility: "कर्नाटक राज्यातील रहिवासी शेतकरी",
    benefits: "शेती साहित्याचे वाजवी दरात वितरण आणि तांत्रिक सल्ला सेवा",
    documents_required: "आधार कार्ड, शेतकरी ओळखपत्र"
  },
  "KA-RM": {
    title: "रायता मित्र योजना (कर्नाटक)",
    description: "शेतकऱ्यांना दर्जेदार बियाणे, खते, कीटकनाशके आणि तांत्रिक माहिती रास्त दरात उपलब्ध करून देणे.",
    eligibility: "कर्नाटक राज्यातील रहिवासी शेतकरी",
    benefits: "शेती साहित्याचे वाजवी दरात वितरण आणि तांत्रिक सल्ला सेवा",
    documents_required: "आधार कार्ड, शेतकरी ओळखपत्र"
  },
  // 19. TN-CMGIS
  "Chief Minister’s Comprehensive Crop Insurance Scheme": {
    title: "मुख्यमंत्री सर्वसमावेशक पीक विमा योजना (तमिळनाडू)",
    description: "प्रतिकूल हवामानामुळे किंवा नैसर्गिक आपत्तीमुळे होणाऱ्या पिकांच्या नुकसानीपासून शेतकऱ्यांना विमा संरक्षण देणे.",
    eligibility: "तमिळनाडू राज्यातील अधिसूचित पिकांची लागवड करणारे शेतकरी",
    benefits: "अत्यंत कमी विमा हप्त्यामध्ये पीक नुकसानीची आर्थिक भरपाई",
    documents_required: "आधार कार्ड, पट्टा/चित्ता उतारा, बँक पासबुक"
  },
  "TN-CMGIS": {
    title: "मुख्यमंत्री सर्वसमावेशक पीक विमा योजना (तमिळनाडू)",
    description: "प्रतिकूल हवामानामुळे किंवा नैसर्गिक आपत्तीमुळे होणाऱ्या पिकांच्या नुकसानीपासून शेतकऱ्यांना विमा संरक्षण देणे.",
    eligibility: "तमिळनाडू राज्यातील अधिसूचित पिकांची लागवड करणारे शेतकरी",
    benefits: "अत्यंत कमी विमा हप्त्यामध्ये पीक नुकसानीची आर्थिक भरपाई",
    documents_required: "आधार कार्ड, पट्टा/चित्ता उतारा, बँक पासबुक"
  },
  // 20. TN-SHCS
  "Soil Health Card Scheme (TN)": {
    title: "मृदा आरोग्य पत्रिका योजना (तमिळनाडू)",
    description: "जमिनीची सुपीकता टिकवून ठेवण्यासाठी मातीची तपासणी आणि खत वापराचे सल्ले देणे.",
    eligibility: "तमिळनाडू राज्यातील रहिवासी शेतकरी",
    benefits: "मोफत माती चाचणी आणि खतांच्या वापरावर मार्गदर्शक अहवाल",
    documents_required: "आधार कार्ड, शेत जमिनीचा तपशील"
  },
  "TN-SHCS": {
    title: "मृदा आरोग्य पत्रिका योजना (तमिळनाडू)",
    description: "जमिनीची सुपीकता टिकवून ठेवण्यासाठी मातीची तपासणी आणि खत वापराचे सल्ले देणे.",
    eligibility: "तमिळनाडू राज्यातील रहिवासी शेतकरी",
    benefits: "मोफत माती चाचणी आणि खतांच्या वापरावर मार्गदर्शक अहवाल",
    documents_required: "आधार कार्ड, शेत जमिनीचा तपशील"
  },
  // 21. PB-BHA
  "Bhavantar Bhugtan Yojana": {
    title: "भावांतर भुगतान योजना (पंजाब)",
    description: "शेतीमालाला बाजारात कमी दर मिळाल्यास बाजार भाव आणि किमान हमी भाव यातील फरकाची रक्कम शेतकऱ्याला देणे.",
    eligibility: "पंजाबमधील अधिसूचित पिके घेणारे आणि बाजार समितीत विक्री करणारे शेतकरी",
    benefits: "हमीभाव व बाजारभाव मधील फरकाची रक्कम थेट बँक खात्यात वर्ग",
    documents_required: "आधार कार्ड, ७/१२ उतारा, मंडी विक्री पावती, बँक तपशील"
  },
  "PB-BHA": {
    title: "भावांतर भुगतान योजना (पंजाब)",
    description: "शेतीमालाला बाजारात कमी दर मिळाल्यास बाजार भाव आणि किमान हमी भाव यातील फरकाची रक्कम शेतकऱ्याला देणे.",
    eligibility: "पंजाबमधील अधिसूचित पिके घेणारे आणि बाजार समितीत विक्री करणारे शेतकरी",
    benefits: "हमीभाव व बाजारभाव मधील फरकाची रक्कम थेट बँक खात्यात वर्ग",
    documents_required: "आधार कार्ड, ७/१२ उतारा, मंडी विक्री पावती, बँक तपशील"
  },
  // 22. TS-RB
  "Rythu Bandhu Scheme": {
    title: "रयतू बंधू योजना (तेलंगणा)",
    description: "शेतकऱ्यांना लागवड हंगामात बियाणे, खते आणि इतर निविष्ठा खरेदी करण्यासाठी थेट आर्थिक गुंतवणूक सहाय्य देणे.",
    eligibility: "तेलंगणा राज्यातील जमीनधारक शेतकरी",
    benefits: "प्रति एकर, प्रति हंगाम निश्चित रोख रक्कम थेट बँक खात्यात जमा",
    documents_required: "आधार कार्ड, पट्टादार पासबुक (जमीन नोंदी), बँक पासबुक"
  },
  "TS-RB": {
    title: "रयतू बंधू योजना (तेलंगणा)",
    description: "शेतकऱ्यांना लागवड हंगामात बियाणे, खते आणि इतर निविष्ठा खरेदी करण्यासाठी थेट आर्थिक गुंतवणूक सहाय्य देणे.",
    eligibility: "तेलंगणा राज्यातील जमीनधारक शेतकरी",
    benefits: "प्रति एकर, प्रति हंगाम निश्चित रोख रक्कम थेट बँक खात्यात जमा",
    documents_required: "आधार कार्ड, पट्टादार पासबुक (जमीन नोंदी), बँक पासबुक"
  }
};

const SchemeCard = ({ scheme, language = 'EN' }) => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);


  // Utility to clean raw HTML, asterisks, and extra spaces from database text
  const cleanText = (text) => {
    if (!text) return "";
    return text.replace(/<[^>]*>?/gm, '') // strip HTML
               .replace(/\*/g, '')        // remove asterisks
               .replace(/&nbsp;/g, ' ')   // remove &nbsp;
               .replace(/\s+/g, ' ')      // remove extra spaces
               .trim();
  };

  // Utility to truncate long text for the card preview
  const truncateText = (text, maxLength) => {
      if (!text) return "";
      const clean = cleanText(text);
      if (clean.length <= maxLength) return clean;
      return clean.substring(0, maxLength) + "...";
  };

  // Extract variables
  let { title, description, eligibility, benefits, documents_required, apply_link } = scheme;

  // Apply Marathi translation to scheme details if selected
  if (language === 'MR') {
    const translation = schemeTranslations[title] || schemeTranslations[scheme.schemeCode];
    if (translation) {
      title = translation.title;
      description = translation.description;
      eligibility = translation.eligibility;
      benefits = translation.benefits;
      documents_required = translation.documents_required;
    }
  }

  // UI Strings
  const ui = {
    EN: {
      learnMore: "Learn More →",
      applyNow: "Apply Now",
      close: "Close",
      desc: "Description:",
      elig: "Eligibility:",
      bene: "Benefits:",
      docs: "Documentation:",
      link: "Official Scheme Link →",
      whyRec: "Why Recommended?"
    },
    MR: {
      learnMore: "अधिक माहिती →",
      applyNow: "आता अर्ज करा",
      close: "बंद करा",
      desc: "वर्णन:",
      elig: "पात्रता:",
      bene: "लाभ/फायदे:",
      docs: "आवश्यक कागदपत्रे:",
      link: "अधिकृत योजना लिंक →",
      whyRec: "का शिफारस केली आहे?"
    }
  }[language] || {
    learnMore: "Learn More →",
    applyNow: "Apply Now",
    close: "Close",
    desc: "Description:",
    elig: "Eligibility:",
    bene: "Benefits:",
    docs: "Documentation:",
    link: "Official Scheme Link →",
    whyRec: "Why Recommended?"
  };

  return (
    <>
      <div className="scheme-card">
        {/* HEADER */}
        <div className="scheme-header">
          <h3>{title}</h3>
        </div>

        {/* BODY */}
        <div className="scheme-body">
          <p>{truncateText(description, 120)}</p>
          
          {/* Eligibility Preview */}
          {eligibility && (
             <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '0.5rem' }}>
                <strong>{ui.elig}</strong> {truncateText(eligibility, 80)}
             </p>
          )}
        </div>

        {/* FOOTER */}
        <div className="scheme-footer" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button onClick={() => setShowModal(true)} style={{ flex: 1, padding: '0.75rem' }}>
              {ui.learnMore}
            </button>
            {apply_link && (
              <a href={apply_link} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: 'center', backgroundColor: '#059669', color: 'white', textDecoration: 'none', padding: '0.75rem', borderRadius: '8px', fontWeight: 'bold' }}>
                 {ui.applyNow}
              </a>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="scheme-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="scheme-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0 }}>{title}</h2>
              <button onClick={() => setShowModal(false)} style={{ fontSize: '2rem', background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', padding: '0 0.5rem', lineHeight: '1' }}>&times;</button>
            </div>

            <div className="modal-body">
              <p><strong>{ui.desc}</strong> {cleanText(description)}</p>

              {scheme.reason && (
                 <p><strong>{ui.whyRec}</strong> {scheme.reason}</p>
              )}

              {eligibility && (
                <p><strong>{ui.elig}</strong> {cleanText(eligibility)}</p>
              )}

              {benefits && (
                <p><strong>{ui.bene}</strong> {cleanText(benefits)}</p>
              )}

              {documents_required && (
                <p><strong>{ui.docs}</strong> {cleanText(documents_required)}</p>
              )}

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'flex-end', borderTop: '1px solid #eee', paddingTop: '1rem' }}>
                <button onClick={() => setShowModal(false)} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#ef4444', color: 'white', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
                  {ui.close}
                </button>
                {apply_link && (
                  <a href={apply_link} target="_blank" rel="noreferrer" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#10b981', color: 'white', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none', textAlign: 'center' }}>
                    {ui.applyNow}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SchemeCard;