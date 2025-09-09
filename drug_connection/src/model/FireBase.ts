import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC9N1gb786QAYcnxawfFkBXsll9Xbu9dME",
  authDomain: "drugconnection-nextjs.firebaseapp.com",
  projectId: "drugconnection-nextjs",
  storageBucket: "drugconnection-nextjs.appspot.com",
  messagingSenderId: "1079910009863",
  appId: "1:1079910009863:web:174b39d89b982a0c1e2ea2",
  measurementId: "G-LKD3ZEPC23"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage();