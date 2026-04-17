import { initializeApp } from "firebase/app";
import { getDatabase, ref, set } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA4Iipb-DyYjY7g7yQFv37PKWgf3ciJWGk",
  authDomain: "portfolioo-aa7e7.firebaseapp.com",
  projectId: "portfolioo-aa7e7",
  storageBucket: "portfolioo-aa7e7.firebasestorage.app",
  messagingSenderId: "596116161628",
  appId: "1:596116161628:web:c708812e3d6d149bae1299",
  measurementId: "G-QR74PPQV34",
  databaseURL: "https://portfolioo-aa7e7-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

async function addAdmin() {
  try {
    await set(ref(db, 'admin'), {
      username: 'admin',
      password: 'password123'
    });
    console.log("Admin credentials added successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error adding admin:", error);
    process.exit(1);
  }
}

addAdmin();
