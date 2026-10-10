import { initializeApp, getApp, getApps } from "firebase/app";
import { getMessaging, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCHmu1GAvr6xnTrXX4j2AF-_7utzPc_kEo",
  authDomain: "salonapp-da00a.firebaseapp.com",
  projectId: "salonapp-da00a",
  storageBucket: "salonapp-da00a.firebasestorage.app",
  messagingSenderId: "937804848747",
  appId: "1:937804848747:web:2ed1ed1f68faac205b1b2e",
  measurementId: "G-FWRB94QTN1",
};

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export async function getFirebaseMessaging() {
  const supported = await isSupported();

  if (!supported) {
    return null;
  }

  return getMessaging(firebaseApp);
}