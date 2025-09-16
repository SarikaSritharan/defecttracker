// Firebase initialization
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDu9zl0LFo2KH3fRy_R7NdtFtH2XPHxHoY",
    authDomain: "defecttracker-c3a7f.firebaseapp.com",
    projectId: "defecttracker-c3a7f",
    storageBucket: "defecttracker-c3a7f.firebasestorage.app",
    messagingSenderId: "931645679080",
    appId: "1:931645679080:web:7cb90b664ebfbc8c0df05d"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
