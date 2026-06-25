import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import {
  getAnalytics,
  isSupported,
} from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyAgvmfAOt3UoEH-TtEaEx7C6JRwo0Ekjt0",
  authDomain: "the-eagle-water-world.firebaseapp.com",
  projectId: "the-eagle-water-world",
  storageBucket: "the-eagle-water-world.firebasestorage.app",
  messagingSenderId: "1078851325377",
  appId: "1:1078851325377:web:126fa9f2793e900091f340",
  measurementId: "G-6X8WXQZFBY",
};

const app = initializeApp(firebaseConfig);

window.firebaseApp = app;

isSupported()
  .then((supported) => {
    if (!supported) return null;

    const analytics = getAnalytics(app);
    window.firebaseAnalytics = analytics;
    return analytics;
  })
  .catch((error) => {
    console.warn("Firebase Analytics initialization skipped.", error);
  });
