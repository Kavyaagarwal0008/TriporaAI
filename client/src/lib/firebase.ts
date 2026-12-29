
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "tripora-ai-login.firebaseapp.com",
  projectId: "tripora-ai-login",
  storageBucket: "tripora-ai-login.firebasestorage.app",
  messagingSenderId: "358220700895",
  appId: "1:358220700895:web:2984fa20b9e80a72c9dd6a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth, provider}