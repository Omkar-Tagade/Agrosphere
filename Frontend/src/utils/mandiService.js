const BASE_CROPS = [
  { commodity: "Wheat (गहू)", basePrice: 2400 },
  { commodity: "Rice (तांदूळ)", basePrice: 3200 },
  { commodity: "Sugarcane (ऊस)", basePrice: 3300 },
  { commodity: "Cotton (कापूस)", basePrice: 7000 },
  { commodity: "Maize (मका)", basePrice: 2200 },
  { commodity: "Bajra (बाजरी)", basePrice: 2500 },
  { commodity: "Soybean (सोयाबीन)", basePrice: 4800 },
  { commodity: "Onion (कांदा)", basePrice: 1800 },
  { commodity: "Tomato (टोमॅटो)", basePrice: 2000 },
  { commodity: "Potato (बटाटा)", basePrice: 1500 },
  { commodity: "Pulses (डाळी)", basePrice: 6500 },
  { commodity: "Vegetables (भाजीपाला)", basePrice: 2500 },
  { commodity: "Fruits (फळे)", basePrice: 5000 },
  { commodity: "Turmeric (हळद)", basePrice: 8500 },
  { commodity: "Garlic (लसूण)", basePrice: 9000 },
  { commodity: "Mustard (मोहरी)", basePrice: 5200 },
  { commodity: "Groundnut (भुईमूग)", basePrice: 6000 },
  { commodity: "Jowar (ज्वारी)", basePrice: 2800 },
  { commodity: "Gram (हरभरा)", basePrice: 5500 },
  { commodity: "Coriander (कोथिंबीर)", basePrice: 7500 },
  { commodity: "Chilli (मिरची)", basePrice: 12000 },
  { commodity: "Paddy (धान)", basePrice: 2100 },
  { commodity: "Apple (सफरचंद)", basePrice: 8000 },
  { commodity: "Banana (केळी)", basePrice: 1500 },
  { commodity: "Grapes (द्राक्षे)", basePrice: 4000 }
];

const MARKETS = ["Local Market (स्थानिक बाजार)", "APMC Pune", "APMC Nashik", "APMC Mumbai", "APMC Nagpur", "APMC Solapur", "Azadpur Mandi", "Lasalgaon"];

// Generate consistent random variations based on date and crop name
const getDailyFluctuation = (basePrice, commodityName) => {
  const today = new Date();
  const dateSeed = today.getDate() + today.getMonth() * 31 + today.getFullYear();
  const nameSeed = commodityName.charCodeAt(0) + commodityName.charCodeAt(commodityName.length - 1);
  
  // Fluctuation between -5% to +5%
  const randomFactor = ((dateSeed * nameSeed) % 11) - 5; 
  return basePrice + (basePrice * (randomFactor / 100));
};

export const fetchReliableMandiRates = async (searchQuery = "") => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const date = new Date().toLocaleDateString('en-GB');
  
  // Generate rates for all base crops
  let allRates = BASE_CROPS.map(crop => {
    const dailyPrice = getDailyFluctuation(crop.basePrice, crop.commodity);
    
    // Assign a pseudo-random market based on crop name length
    const marketIndex = crop.commodity.length % MARKETS.length;
    const market = MARKETS[marketIndex];
    
    return {
      commodity: crop.commodity,
      market: market,
      min_price: Math.floor(dailyPrice * 0.95),
      max_price: Math.floor(dailyPrice * 1.05),
      modal_price: Math.floor(dailyPrice),
      update_date: date
    };
  });

  if (!searchQuery.trim()) {
    return { data: allRates, isFallback: false };
  }

  const query = searchQuery.toLowerCase().trim();
  
  // 1. Exact or partial match
  let matched = allRates.filter(rate => rate.commodity.toLowerCase().includes(query));
  
  // 2. Fallback / Fuzzy matching: If no exact match, find closest by character overlap
  if (matched.length === 0) {
    matched = allRates.map(rate => {
      const cName = rate.commodity.toLowerCase();
      // Count matching characters
      let score = 0;
      for (let i = 0; i < query.length; i++) {
        if (cName.includes(query[i])) score++;
      }
      return { ...rate, score };
    })
    .filter(rate => rate.score > query.length * 0.4) // At least 40% char match
    .sort((a, b) => b.score - a.score)
    .slice(0, 3) // Top 3 closest matches
    .map(({ score, ...rest }) => rest);

    return { data: matched, isFallback: true };
  }

  return { data: matched, isFallback: false };
};
