import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCbPdCbsDXzrvZyx-_M6jD4_20XkEGZwTU",
  authDomain: "popo-9452f.firebaseapp.com",
  projectId: "popo-9452f",
  storageBucket: "popo-9452f.firebasestorage.app",
  messagingSenderId: "407208514841",
  appId: "1:407208514841:web:0fddf2a823ca7552252188",
  measurementId: "G-L6M02HPZPS"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export default db;