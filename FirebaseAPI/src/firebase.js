// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA58GzKBvVXK_rMA0ODBAjg1fKptdm3zN8",
  authDomain: "auth-24cce.firebaseapp.com",
  projectId: "auth-24cce",
  storageBucket: "auth-24cce.firebasestorage.app",
  messagingSenderId: "211481346966",
  appId: "1:211481346966:web:14a41e746b146268f053b7",
  databaseURL : "https://my-crud-61b4b-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
