import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPnJAg1ptSRZdHVhrE0I7Ai1004gZiGc0",
  authDomain: "mavi-e-ticaret.firebaseapp.com",
  projectId: "mavi-e-ticaret",
  storageBucket: "mavi-e-ticaret.firebasestorage.app",
  messagingSenderId: "687621155544",
  appId: "1:687621155544:web:35964e6266dc32ee68c5ad"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };