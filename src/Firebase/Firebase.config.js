// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAaCV8-xSHJ3lDatYJaEqeBuVacbZgRIYA",
  authDomain: "fir-fighter-56278.firebaseapp.com",
  projectId: "fir-fighter-56278",
  storageBucket: "fir-fighter-56278.firebasestorage.app",
  messagingSenderId: "871272839591",
  appId: "1:871272839591:web:7ee3309759f0755b081e82"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);