'use client';

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Aynı Firebase projesi mobil uygulamayla paylaşılıyor — bkz. mobile/src/firebase.ts.
// Bu değerler gizli değildir (Firebase web config'i istemci tarafında herkese açıktır);
// gerçek erişim kontrolü Firestore güvenlik kuralları ve sunucu tarafı admin
// oturumuyla sağlanır.
const firebaseConfig = {
  apiKey: 'AIzaSyBsoz4-IkPRPvGKphmtJayDNeoQrYOXS4M',
  authDomain: 'gider-takip-c8dac.firebaseapp.com',
  projectId: 'gider-takip-c8dac',
  storageBucket: 'gider-takip-c8dac.firebasestorage.app',
  messagingSenderId: '1071441132353',
  appId: '1:1071441132353:web:4bdb6b4f06d9056c96ffc0',
};

export function getFirebaseAuth() {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return getAuth(app);
}
