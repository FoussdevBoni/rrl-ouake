import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import {getDatabase} from 'firebase/database'
const firebaseConfig = {
  apiKey: "AIzaSyAy2N4070uBCKJrIc0PTCFv167OTRHVQg8",
  authDomain: "africavox.firebaseapp.com",
  projectId: "africavox",
  storageBucket: "africavox.firebasestorage.app",
  messagingSenderId: "378147659130",
  appId: "1:378147659130:web:0f989756e8693abc18cac3",
  measurementId: "G-8THH7KKMNG"
};
const storageConfig = {
  apiKey: "AIzaSyC75tzVtvXlrBnWHEpfXLmvlj-f_R0TAlo",
  authDomain: "fireskul-a35ad.firebaseapp.com",
  databaseURL: "https://fireskul-a35ad-default-rtdb.firebaseio.com",
  projectId: "fireskul-a35ad",
  storageBucket: "fireskul-a35ad.appspot.com",
  messagingSenderId: "130092425744",
  appId: "1:130092425744:web:1a5036c3bfd98b9fe7a095",
  measurementId: "G-1MXZRBXC82"
}
const app = initializeApp(firebaseConfig);
const appstorage = initializeApp(storageConfig , 'storage');


// Constante pour realtime Database
// Constante pour authentification
export const auth = getAuth(app);
export const storage = getStorage(appstorage);
export const db = getFirestore(app);
export const database = getDatabase(app);

