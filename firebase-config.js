// Firebase Setup
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCUX6V83K81yh8NI2HrGqbF9itMJ00Q72w",
  authDomain: "rakeez-store.firebaseapp.com",
  projectId: "rakeez-store",
  storageBucket: "rakeez-store.appspot.com",
  messagingSenderId: "546082194053",
  appId: "1:546082194053:web:3cc5745e5e99e64b075fec"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);