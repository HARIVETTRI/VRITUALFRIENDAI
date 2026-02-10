import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDMZR2SjmoqIpeF_1RhN4neRwHs46t3epY",
  authDomain: "vritualfriendai.firebaseapp.com",
  projectId: "vritualfriendai",
  storageBucket: "vritualfriendai.firebasestorage.app",
  messagingSenderId: "601358358893",
  appId: "1:601358358893:web:8bb4d716dab00d79eee264"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
