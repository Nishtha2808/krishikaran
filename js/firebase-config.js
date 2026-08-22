const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "krishikaran.firebaseapp.com",
  projectId: "krishikaran",
  storageBucket: "krishikaran.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:demo"
};

window.krishikaranFirebase = firebaseConfig;

window.saveProfileCloud = async function (profile) {
  console.info("Firebase demo: profile would sync here", profile);
  localStorage.setItem("krishikaran_profile", JSON.stringify(profile));
};

window.saveByproductCloud = async function (listing) {
  console.info("Firebase demo: byproduct listing would sync here", listing);
};