// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBq6x2g1eGwkKaIBImDsdMo5cFCfAygde4",
  authDomain: "coffee-store-app-23a53.firebaseapp.com",
  projectId: "coffee-store-app-23a53",
  storageBucket: "coffee-store-app-23a53.firebasestorage.app",
  messagingSenderId: "1076010178222",
  appId: "1:1076010178222:web:49f4671b9efb19163bff3f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
