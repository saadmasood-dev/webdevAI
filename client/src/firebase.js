// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth, GoogleAuthProvider } from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsFtIACojDBySST9skir6h12Kzz71HY1o",
  authDomain: "webgenai-276e3.firebaseapp.com",
  projectId: "webgenai-276e3",
  storageBucket: "webgenai-276e3.firebasestorage.app",
  messagingSenderId: "1062344684535",
  appId: "1:1062344684535:web:087c7ae58f365badd8b4f2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}