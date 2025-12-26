import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, OAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB1sE7nyn88B56A35MN9moFvwUKRny9Qns",
  authDomain: "finedge-8cec3.firebaseapp.com",
  projectId: "finedge-8cec3",
  storageBucket: "finedge-8cec3.appspot.com",
  messagingSenderId: "829289303852",
  appId: "1:829289303852:web:5966970b359f3203322689",
  measurementId: "G-DC2RYFHHFH",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// ✅ Declare & export ONLY ONCE
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const microsoftProvider = new OAuthProvider("microsoft.com");
