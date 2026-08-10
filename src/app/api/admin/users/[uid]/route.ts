import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/session';
import { deleteUserAccount, setUserRole } from '@/lib/admin-users';

type Params = { params: Promise<{ uid: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const admin = await verifyAdminSession();
  if (!admin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });

  const { uid } = await params;
  const { role } = (await request.json().catch(() => ({}))) as { role?: string };
  if (role !== 'user' && role !== 'admin') {
    return NextResponse.json({ error: 'Geçersiz rol' }, { status: 400 });
  }
  if (uid === admin.uid && role !== 'admin') {
    return NextResponse.json(
      { error: 'Kendi yönetici yetkini kaldıramazsın' },
      { status: 400 }
    );
  }

  await setUserRole(uid, role);
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Params) {
  const admin = await verifyAdminSession();
  if (!admin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });

  const { uid } = await params;
  if (uid === admin.uid) {
    return NextResponse.json(
      { error: 'Kendi hesabını buradan silemezsin' },
      { status: 400 }
    );
  }

  await deleteUserAccount(uid);
  return NextResponse.json({ ok: true });
}
