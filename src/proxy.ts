import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE_NAME } from '@/lib/session';

// İyimser (optimistic) kontrol: sadece çerezin varlığına bakar, Firebase'e
// gitmez. Gerçek doğrulama (rol dahil) admin/(protected)/layout.tsx içinde
// verifyAdminSession() ile yapılır — bkz. src/lib/session.ts.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/admin/login') return NextResponse.next();

  const hasSession = request.cookies.has(SESSION_COOKIE_NAME);
  if (!hasSession) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
