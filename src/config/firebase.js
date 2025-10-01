// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBKPK6U059aShogI4v1AK15SoUMvewLJ-Y",
    authDomain: "crud-app-a4240.firebaseapp.com",
    projectId: "crud-app-a4240",
    storageBucket: "crud-app-a4240.firebasestorage.app",
    messagingSenderId: "802769320835",
    appId: "1:802769320835:web:4eb13c28b0f4bcc89a94b6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)