import 'server-only';
import { cert, getApps, initializeApp, type App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

// Sunucu tarafı Firebase Admin SDK — bir servis hesabı kimlik bilgisi gerektirir.
// Kurulum için repo kökündeki README.md'ye bakın. Bu dosya asla istemciye
// (client component'e) import edilmemeli — 'server-only' paketi bunu derleme
// zamanında garanti eder.
function getAdminApp(): App {
  if (getApps().length) return getApps()[0]!;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      'Firebase Admin yapılandırılmamış — FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL ve ' +
        'FIREBASE_PRIVATE_KEY ortam değişkenlerini .env.local dosyasına ekleyin (bkz. README.md).'
    );
  }

  return initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
  });
}

export function getAdminAuth() {
  return getAuth(getAdminApp());
}

export function getAdminDb() {
  return getFirestore(getAdminApp());
}
