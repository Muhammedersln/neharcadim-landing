import { NextResponse } from 'next/server';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_MS } from '@/lib/session';

// İstemci (admin/login) Firebase ile e-posta/şifre girişi yaptıktan sonra
// aldığı ID token'ı buraya POST eder. Burada rol kontrolü yapılıp, geçerliyse
// httpOnly bir Firebase oturum çerezi oluşturulur.
export async function POST(request: Request) {
  const { idToken } = (await request.json().catch(() => ({}))) as { idToken?: string };
  if (!idToken) {
    return NextResponse.json({ error: 'idToken eksik' }, { status: 400 });
  }

  const auth = getAdminAuth();
  let uid: string;
  try {
    const decoded = await auth.verifyIdToken(idToken);
    uid = decoded.uid;
  } catch {
    return NextResponse.json({ error: 'Oturum doğrulanamadı' }, { status: 401 });
  }

  const userSnap = await getAdminDb().doc(`users/${uid}`).get();
  const role = userSnap.exists ? (userSnap.data()?.role as string | undefined) : undefined;
  if (role !== 'admin') {
    return NextResponse.json(
      { error: 'Bu hesabın yönetici yetkisi yok' },
      { status: 403 }
    );
  }

  const sessionCookie = await auth.createSessionCookie(idToken, {
    expiresIn: SESSION_MAX_AGE_MS,
  });

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, sessionCookie, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_MS / 1000,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(SESSION_COOKIE_NAME);
  return response;
}
