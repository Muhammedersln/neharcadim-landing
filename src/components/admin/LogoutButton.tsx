'use client';

import { useRouter } from 'next/navigation';
import { getFirebaseAuth } from '@/lib/firebase-client';
import { LogOutIcon } from '@/components/icons';

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/admin/session', { method: 'DELETE' });
    await getFirebaseAuth().signOut();
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-black/5 hover:text-ink"
    >
      <LogOutIcon className="h-4 w-4" />
      Çıkış yap
    </button>
  );
}
