import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/session';
import { getUserExpenseStats, listAllUsersMerged } from '@/lib/admin-users';

export async function GET(request: Request) {
  const admin = await verifyAdminSession();
  if (!admin) return NextResponse.json({ error: 'Yetkisiz' }, { status: 401 });

  const url = new URL(request.url);
  const q = (url.searchParams.get('q') ?? '').trim().toLowerCase();
  const page = Math.max(1, Number(url.searchParams.get('page') ?? 1) || 1);
  const pageSize = Math.min(50, Math.max(1, Number(url.searchParams.get('pageSize') ?? 20) || 20));

  const all = await listAllUsersMerged();
  const filtered = q ? all.filter((u) => (u.email ?? '').toLowerCase().includes(q)) : all;

  const start = (page - 1) * pageSize;
  const pageUsers = filtered.slice(start, start + pageSize);
  const withStats = await Promise.all(
    pageUsers.map(async (u) => ({ ...u, stats: await getUserExpenseStats(u.uid) }))
  );

  return NextResponse.json({
    users: withStats,
    total: filtered.length,
    page,
    pageSize,
  });
}
