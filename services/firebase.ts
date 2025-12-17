import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCa0A0-4vuDfJmXhS-NvDdfJ2qx8hgkaUk",
  authDomain: "novoteste-23428.firebaseapp.com",
  projectId: "novoteste-23428",
  storageBucket: "novoteste-23428.appspot.com",
  messagingSenderId: "642850395304",
  appId: "1:642850395304:web:82b871a09dffa19f6f9e9d",
  measurementId: "G-BPW90332WG"
};

// Inicializa o Firebase App
const app = initializeApp(firebaseConfig);

// Exporta Storage e Firestore
export const storage = getStorage(app);
export const db = getFirestore(app);