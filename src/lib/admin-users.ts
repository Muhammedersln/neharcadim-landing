import 'server-only';
import { AggregateField } from 'firebase-admin/firestore';
import { getAdminAuth, getAdminDb } from '@/lib/firebase-admin';

export type AdminUserRow = {
  uid: string;
  email: string | null;
  role: 'user' | 'admin';
  createdAt: string | null;
};

// Kişisel ölçekli bir uygulama için basit tutuldu: tüm Auth kullanıcıları
// (en fazla 10 sayfa / 10.000 kullanıcı) belleğe çekilip Firestore role
// alanıyla birleştiriliyor. Kullanıcı sayısı büyürse Firestore tarafında
// indexli/sayfalanan bir sorguya taşınmalı.
export async function listAllUsersMerged(): Promise<AdminUserRow[]> {
  const auth = getAdminAuth();
  const db = getAdminDb();

  const authUsers: Array<{ uid: string; email: string | null; creationTime: string }> = [];
  let pageToken: string | undefined;
  for (let i = 0; i < 10; i++) {
    const page = await auth.listUsers(1000, pageToken);
    for (const u of page.users) {
      authUsers.push({ uid: u.uid, email: u.email ?? null, creationTime: u.metadata.creationTime });
    }
    if (!page.pageToken) break;
    pageToken = page.pageToken;
  }

  const refs = authUsers.map((u) => db.doc(`users/${u.uid}`));
  const snaps = refs.length ? await db.getAll(...refs) : [];
  const roleByUid = new Map(snaps.map((s) => [s.id, (s.data()?.role as string) ?? 'user']));

  return authUsers
    .map((u) => ({
      uid: u.uid,
      email: u.email,
      role: (roleByUid.get(u.uid) === 'admin' ? 'admin' : 'user') as 'user' | 'admin',
      createdAt: u.creationTime,
    }))
    .sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
}

export async function getUserExpenseStats(uid: string): Promise<{ count: number; total: number }> {
  const coll = getAdminDb().collection(`users/${uid}/expenses`);
  const snap = await coll
    .aggregate({ count: AggregateField.count(), total: AggregateField.sum('amount') })
    .get();
  const data = snap.data();
  return { count: data.count, total: data.total ?? 0 };
}

export async function setUserRole(uid: string, role: 'user' | 'admin'): Promise<void> {
  await getAdminDb().doc(`users/${uid}`).set({ role }, { merge: true });
}

// mobile/src/auth.ts::deleteAccount ile aynı temizliği sunucu tarafında yapar.
export async function deleteUserAccount(uid: string): Promise<void> {
  const db = getAdminDb();
  const expenseRefs = await db.collection(`users/${uid}/expenses`).listDocuments();
  await Promise.all(expenseRefs.map((ref) => ref.delete()));
  await db.doc(`users/${uid}/settings/limits`).delete().catch(() => {});
  await db.doc(`users/${uid}/settings/categories`).delete().catch(() => {});
  await db.doc(`users/${uid}`).delete().catch(() => {});
  await getAdminAuth().deleteUser(uid);
}
