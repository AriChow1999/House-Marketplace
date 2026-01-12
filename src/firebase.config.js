/* eslint-disable no-unused-vars */

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAv4wILCWn-b7vrgdbJcW8UXFEVhUCpoWk",
    authDomain: "house-marketplace-app-9ac6f.firebaseapp.com",
    projectId: "house-marketplace-app-9ac6f",
    storageBucket: "house-marketplace-app-9ac6f.firebasestorage.app",
    messagingSenderId: "570976793871",
    appId: "1:570976793871:web:4801c1fc355d9a8f5a7a7a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore();