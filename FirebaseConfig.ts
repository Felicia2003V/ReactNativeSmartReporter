import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBU3ObyJUcerzU8e-HHl4--lr8YTa6FGIg",
  authDomain: "ionic-smart-reporter-818e2.firebaseapp.com",
  projectId: "ionic-smart-reporter-818e2",
  storageBucket: "ionic-smart-reporter-818e2.firebasestorage.app",
  messagingSenderId: "1092456947980",
  appId: "1:1092456947980:web:23dca762f160c4f8bba929"
};

export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
export const FIREBASE_AUTH = initializeAuth(FIREBASE_APP, { persistence: (Platform.OS !== 'web') ? getReactNativePersistence(ReactNativeAsyncStorage) : undefined });

export const FIREBASE_STORAGE = getStorage(FIREBASE_APP);