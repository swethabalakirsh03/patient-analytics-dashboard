// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvOoLgHFvFn1QDv7-LQWfWM7IlbIrADH0",
  authDomain: "medcore-dashboard-560ab.firebaseapp.com",
  projectId: "medcore-dashboard-560ab",
  storageBucket: "medcore-dashboard-560ab.firebasestorage.app",
  messagingSenderId: "992055185551",
  appId: "1:992055185551:web:305ad770e294a8c5b2a0fa",
  measurementId: "G-1S7GF0CFCS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// ✅ THIS WAS MISSING
export const auth = getAuth(app);