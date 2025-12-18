// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
// import { getAnalytics } from "firebase/analytics"; // Uncomment if you need Firebase Analytics

//IMPORTANT: Replace the placeholder values below with YOUR Firebase project's configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDHaL6WO9zFJhVYLbQ2jryo44rQCy68NsE",
  authDomain: "login-d1584.firebaseapp.com",
  databaseURL: "https://login-d1584-default-rtdb.firebaseio.com",
  projectId: "login-d1584",
  storageBucket: "login-d1584.firebasestorage.app",
  messagingSenderId: "215065108696",
  appId: "1:215065108696:web:59845550146cddceeeb7ad",
  measurementId: "G-07LPD4KHB9"
};
// Initialize Firebase
let app;
let auth;
let db;
let rtdb;
// let analytics; // Uncomment if you need Firebase Analytics

try {
  app = initializeApp(firebaseConfig);
  console.log("Firebase app initialized successfully.");

  // Initialize Firebase Authentication and get a reference to the service
  auth = getAuth(app);
  console.log("Firebase Auth initialized.");

  // Initialize Cloud Firestore and get a reference to the service (as 'db')
  db = getFirestore(app);
  console.log("Cloud Firestore initialized as 'db'.");

  // Initialize Firebase Realtime Database and get a reference to the service (as 'rtdb')
  // Only include this if you are actually using Realtime Database
  rtdb = getDatabase(app);
  console.log("Firebase Realtime Database initialized as 'rtdb'.");

  // analytics = getAnalytics(app); // Uncomment if you need Firebase Analytics
  // console.log("Firebase Analytics initialized."); // Uncomment if you need Firebase Analytics

} catch (error) {
  console.error("Error initializing Firebase:", error);
  // You might want to display a message to the user or handle this error appropriately
  // For example, you could set a global error state that your UI can react to.
}

// Export the instances
export { auth, app, db, rtdb /*, analytics */ }; // Uncomment analytics if you use it