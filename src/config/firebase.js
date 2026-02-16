import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// TODO: Replace with your Firebase project configuration
// You can find this in Firebase Console > Project Settings > General > Your apps
const firebaseConfig = {
  apiKey: "AIzaSyAFTjzz3YdM23mqcEL0VXKu0xoQrHn2_jA",
  authDomain: "makuguren-access-sites.firebaseapp.com",
  projectId: "makuguren-access-sites",
  storageBucket: "makuguren-access-sites.firebasestorage.app",
  messagingSenderId: "966022598716",
  appId: "1:966022598716:web:8edb6966e79cdeb4813339",
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

export { db }
