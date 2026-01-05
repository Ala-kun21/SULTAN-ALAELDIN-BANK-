import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAT66g3LYcQX9-H0cASAofOXtAU6_FvKbg",
  authDomain: "sultan-alaeldin-bank.firebaseapp.com",
  projectId: "sultan-alaeldin-bank",
  storageBucket: "sultan-alaeldin-bank.firebasestorage.app",
  messagingSenderId: "963210085002",
  appId: "1:963210085002:web:b16b305df845a3205a2373",
  measurementId: "G-3587433KV9"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };