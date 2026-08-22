window.SEED = {
  machines: [
    { id: "m1", cat: "tractor", name: "सोनालिका DI 750", brand: "Sonalika", model: "DI 750", hp: "50 HP", rent: 1200, km: 2.4, owner: "राम सिंह", phone: "9876543210", place: "मेरठ", dates: "15 Oct – 30 Oct", emoji: "🚜" },
    { id: "m2", cat: "tractor", name: "John Deere 5045 D", brand: "John Deere", model: "5045 D", hp: "45 HP", rent: 1800, km: 4.1, owner: "सुरेश पाल", phone: "9811122233", place: "मुजफ्फरनगर", dates: "12 Oct – 28 Oct", emoji: "🚜" },
    { id: "m3", cat: "harvester", name: "Mahindra Combine", brand: "Mahindra", model: "Swabhiman", hp: "76 HP", rent: 4500, km: 6.0, owner: "अजय चौधरी", phone: "9900112233", place: "बागपत", dates: "20 Oct – 5 Nov", emoji: "🌾" },
    { id: "m4", cat: "rotavator", name: "Fieldking Rotavator", brand: "Fieldking", model: "FK-7", hp: "—", rent: 700, km: 1.8, owner: "विकास तोमर", phone: "9765432100", place: "मेरठ", dates: "Any day", emoji: "🛠️" },
    { id: "m5", cat: "trolley", name: "Hydraulic Trolley", brand: "Local", model: "10 Ton", hp: "—", rent: 500, km: 3.2, owner: "नरेन्द्र", phone: "9123456780", place: "हापुड़", dates: "This week", emoji: "🚛" },
    { id: "m6", cat: "thresher", name: "Wheat Thresher", brand: "Standard", model: "WT-32", hp: "—", rent: 900, km: 5.5, owner: "प्रकाश", phone: "9988776655", place: "गाजियाबाद", dates: "Oct harvest", emoji: "⚙️" },
    { id: "m7", cat: "sprayer", name: "Boom Sprayer", brand: "ASPEE", model: "B20", hp: "—", rent: 350, km: 2.0, owner: "मोहन लाल", phone: "9001122334", place: "मेरठ", dates: "Daily", emoji: "🚿" },
    { id: "m8", cat: "cutter", name: "Chaff Cutter", brand: "Kirloskar", model: "CC-2", hp: "2 HP", rent: 250, km: 1.1, owner: "हरीश", phone: "9112233445", place: "मेरठ", dates: "Anytime", emoji: "✂️" },
    { id: "m9", cat: "cultivator", name: "9 Tyne Cultivator", brand: "Mahindra", model: "9T", hp: "—", rent: 400, km: 3.8, owner: "योगेश", phone: "9223344556", place: " shamli", dates: "Nov", emoji: "🔧" },
    { id: "m10", cat: "pump", name: "Diesel Pump Set", brand: "Kirloskar", model: "5 HP", hp: "5 HP", rent: 300, km: 0.9, owner: "इकबाल", phone: "9334455667", place: "मेरठ", dates: "Anytime", emoji: "💧" }
  ],
  produce: [
    { id: "p1", crop: "wheat", qty: 30, price: 2200, village: "कांठ, मेरठ", owner: "राम सिंह", mode: "both", emoji: "🌾" },
    { id: "p2", crop: "paddy", qty: 18, price: 1950, village: "बागपत", owner: "सीता देवी", mode: "money", emoji: "🍚" },
    { id: "p3", crop: "maize", qty: 12, price: 1700, village: "हापुड़", owner: "अजय", mode: "barter", emoji: "🌽" },
    { id: "p4", crop: "cotton", qty: 8, price: 6500, village: "shamli", owner: "गुर्मीत", mode: "both", emoji: "☁️" },
    { id: "p5", crop: "mustard", qty: 10, price: 5400, village: "मुजफ्फरनगर", owner: "सुरेश", mode: "money", emoji: "🟡" }
  ],
  lands: [
    { id: "l1", acres: 4, rent: 8000, crop: "गेहूं / धान", place: "कांठ, मेरठ", water: "ट्यूबवेल", emoji: "🌿" },
    { id: "l2", acres: 2.5, rent: 5500, crop: "गन्ना", place: "बागपत", water: "नहर", emoji: "🌱" },
    { id: "l3", acres: 6, rent: 12000, crop: "सब्जी", place: "गाजियाबाद", water: "ट्यूबवेल", emoji: "🥬" }
  ],
  byproducts: [
    { id: "b1", product: "गेहूं का भूसा (Wheat Straw)", qty: 500, unit: "किग्रा", price: 8, place: "मेरठ", quality: "सूखा, साफ", emoji: "🌾" },
    { id: "b2", product: "धान की भूसी (Paddy Husk)", qty: 300, unit: "किग्रा", price: 5, place: "बागपत", quality: "ताज़ा", emoji: "🌾" },
    { id: "b3", product: "गोबर खाद (Cow Dung Manure)", qty: 1000, unit: "किग्रा", price: 3, place: "हापुड़", quality: "जैविक", emoji: "💩" },
    { id: "b4", product: "गन्ने की खोई (Bagasse)", qty: 400, unit: "किग्रा", price: 4, place: "मुजफ्फरनगर", quality: "सूखी", emoji: "🎋" },
    { id: "b5", product: "मक्के के भुट्टे (Corn Cobs)", qty: 250, unit: "किग्रा", price: 6, place: "शामली", quality: "साफ", emoji: "🌽" }
  ]
};

// ---- Persisted user-submitted byproduct listings (localStorage-backed) ----
(function loadStoredByproducts() {
  try {
    const stored = JSON.parse(localStorage.getItem("krishikaran_byproducts") || "[]");
    if (Array.isArray(stored) && stored.length) {
      window.SEED.byproducts = window.SEED.byproducts.concat(stored);
    }
  } catch (e) {
    console.warn("Could not load stored byproducts", e);
  }
})();

// Call this from sell-byproduct.html's Save button.
// listing = { product, qty, unit, price, place, quality, phone, harvestDate }
window.saveByproductListing = function (listing) {
  const entry = Object.assign(
    {
      id: "b_" + Date.now(),
      emoji: "🌱"
    },
    listing
  );

  // 1. Add to in-memory SEED so it shows immediately this session
  window.SEED.byproducts.push(entry);

  // 2. Persist to localStorage so it survives reload
  try {
    const stored = JSON.parse(localStorage.getItem("krishikaran_byproducts") || "[]");
    stored.push(entry);
    localStorage.setItem("krishikaran_byproducts", JSON.stringify(stored));
  } catch (e) {
    console.warn("Could not persist byproduct listing", e);
  }

  // 3. Stub cloud sync (matches firebase-config.js pattern)
  if (window.saveByproductCloud) {
    window.saveByproductCloud(entry);
  }

  return entry;
};