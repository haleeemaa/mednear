// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB6ogOOVg_RdzSvl14IpHUj8YrcLWJnNOk",
  authDomain: "mednear2.firebaseapp.com",
  projectId: "mednear2",
  storageBucket: "mednear2.firebaseapp.com",
  messagingSenderId: "626579516367",
  appId: "1:626579516367:web:146697f13467d4737180ba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getDatabase(app);

// Log to confirm Firebase is initialized
console.log("✅ Firebase initialized successfully");