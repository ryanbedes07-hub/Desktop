// Firebase initialization (ES module)
// Replace the placeholder values below with your Firebase project's config.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-database.js';

const firebaseConfig = {
  apiKey: "AIzaSyBjmDhm90qB_DjdUN99zApTzSjlfI8WvcQ",
  authDomain: "joyful-6816f.firebaseapp.com",
  databaseURL: "https://joyful-6816f-default-rtdb.firebaseio.com",
  projectId: "joyful-6816f",
  storageBucket: "joyful-6816f.firebasestorage.app",
  messagingSenderId: "877768118989",
  appId: "1:877768118989:web:f4be69e310bcebdb9c8f84"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// Realtime Database (so the app can write both Firestore and RTDB if desired)
const rtdb = getDatabase(app);

export { app, auth, db, rtdb };

// Notes:
// - Fill in the firebaseConfig values from your Firebase console.
// - For production, don't commit real secrets to source control. Use environment
//   variables or a secure secret store. For a desktop app the web config is
//   typically safe to include because Firebase uses rules to protect data.
