// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCRgnqpOobPwjvzvBKJsgyFQViN3TufteA",
  authDomain: "smart-care-ca9ee.firebaseapp.com",
  projectId: "smart-care-ca9ee",
  storageBucket: "smart-care-ca9ee.firebasestorage.app",
  messagingSenderId: "900524263296",
  appId: "1:900524263296:web:c81deab9107eca4b5be365",
  measurementId: "G-J8PV49805L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);