import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';

export const SESSION_COOKIE_NAME = 'session';
export const SESSION_MAX_AGE_MS = 5 * 24 * 60 * 60 * 1000; // 5 gün

export type AdminSession = { uid: string; email: string | null };

// Oturum çerezini doğrular ve Firestore'daki role alanını kontrol eder — bkz.
// mobile/src/auth.ts (aynı users/{uid}.role alanı mobil uygulamada da kullanılıyor).
// React cache() ile bir istek (request) içinde tekrar tekrar çağrılsa da yalnızca
// bir kez Firebase'e gider.
export const verifyAdminSession = cache(async (): Promise<AdminSession | null> => {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!sessionCookie) return null;

  try {
    const decoded = await getAdminAuth().verifySessionCookie(sessionCookie, true);
    const snap = await getAdminDb().doc(`users/${decoded.uid}`).get();
    const role = snap.exists ? (snap.data()?.role as string | undefined) : undefined;
    if (role !== 'admin') return null;
    return { uid: decoded.uid, email: decoded.email ?? null };
  } catch {
    return null;
  }
});
