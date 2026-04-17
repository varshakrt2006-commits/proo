import { initializeApp, getApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA4Iipb-DyYjY7g7yQFv37PKWgf3ciJWGk",
  authDomain: "portfolioo-aa7e7.firebaseapp.com",
  projectId: "portfolio-475d1",
  storageBucket: "portfolioo-aa7e7.firebasestorage.app",
  messagingSenderId: "596116161628",
  appId: "1:596116161628:web:c708812e3d6d149bae1299",
  measurementId: "G-QR74PPQV34",
  databaseURL: "https://portfolio-475d1-default-rtdb.firebaseio.com"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getDatabase(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
