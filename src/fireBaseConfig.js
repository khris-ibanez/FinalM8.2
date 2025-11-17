import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"
import { getFirestore } from "firebase/firestore/lite";

const firebaseConfig = {
  apiKey: "AIzaSyDEjrIme5TCdnflAooLs9rsCpmFR82TtBo",
  authDomain: "vue-prueba-b6421.firebaseapp.com",
  projectId: "vue-prueba-b6421",
  storageBucket: "vue-prueba-b6421.firebasestorage.app",
  messagingSenderId: "757577292865",
  appId: "1:757577292865:web:f99fa36a899f5d0fd0bac0",
  
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore();

export {auth, db};
