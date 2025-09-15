// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYpl28_adW5KrJO0LlBEv64m_U9Ll0oXs",
  authDomain: "injector-85594.firebaseapp.com",
  databaseURL: "https://injector-85594-default-rtdb.firebaseio.com",
  projectId: "injector-85594",
  storageBucket: "injector-85594.firebasestorage.app",
  messagingSenderId: "573947041883",
  appId: "1:573947041883:web:3db71deb2b55de4789877e",
  measurementId: "G-H6TVB4D6TR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };