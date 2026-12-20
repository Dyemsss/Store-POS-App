// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDJ7tWlUzfO5pSEBNxLsVzjcXLkGaQ9ETI",
  authDomain: "store-pos-ee489.firebaseapp.com",
  projectId: "store-pos-ee489",
  storageBucket: "store-pos-ee489.firebasestorage.app",
  messagingSenderId: "155857412142",
  appId: "1:155857412142:web:4c39ce820b6b0208b47fbf",
  measurementId: "G-P5YD8J23WS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);