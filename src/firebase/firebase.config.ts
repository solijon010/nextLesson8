// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDzUo6qzL6-Gg_6qTNuCSM9OYWp8Rdp_cY",
  authDomain: "gameclub-18c10.firebaseapp.com",
  projectId: "gameclub-18c10",
  storageBucket: "gameclub-18c10.firebasestorage.app",
  messagingSenderId: "668541269089",
  appId: "1:668541269089:web:fb10a277d58137901e2620"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
