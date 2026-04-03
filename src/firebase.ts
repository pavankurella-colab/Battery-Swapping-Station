import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/* Firebase configuration */
const firebaseConfig = {
  apiKey: "AIzaSyCCgVuGFNx2OyaSwG2jj0L2iSFhwmtjfp8",
  authDomain: "bms-app-b1fdd.firebaseapp.com",
  projectId: "bms-app-b1fdd",
  storageBucket: "bms-app-b1fdd.firebasestorage.app",
  messagingSenderId: "992817513100",
  appId: "1:992817513100:web:89e932b83d98787d8ff1a9"
};

/* Initialize Firebase */
export const app = initializeApp(firebaseConfig);

/* Firebase Authentication */
export const auth = getAuth(app);

/* Firestore Database */
export const db = getFirestore(app);