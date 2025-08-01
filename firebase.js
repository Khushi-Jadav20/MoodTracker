// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBZ56HX2dSLlCFKzN4WnVjAgyD68Q2NqOo",
  authDomain: "mood-tracker-74b38.firebaseapp.com",
  projectId: "mood-tracker-74b38",
  storageBucket: "mood-tracker-74b38.firebasestorage.app",
  messagingSenderId: "302348767446",
  appId: "1:302348767446:web:3290b6b362b1849b14b977",
  measurementId: "G-MDD3BF6B18"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {auth};