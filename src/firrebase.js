// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBoIyYs4KYXxEJ_8MYXKam4x8FBYo9whvo",
  authDomain: "devdiaries-made-by-techies.firebaseapp.com",
  projectId: "devdiaries-made-by-techies",
  storageBucket: "devdiaries-made-by-techies.firebasestorage.app",
  messagingSenderId: "349026304314",
  appId: "1:349026304314:web:620bfebe1ff84f73ee9003",
  measurementId: "G-03WPV8LSF3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);