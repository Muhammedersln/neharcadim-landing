import Link from 'next/link';
import type { Metadata } from 'next';
import { listAllUsersMerged } from '@/lib/admin-users';
import { UsersIcon, ShieldIcon } from '@/components/icons';

export const metadata: Metadata = { title: 'Panel' };

export default async function AdminDashboardPage() {
  const users = await listAllUsersMerged();
  const adminCount = users.filter((u) => u.role === 'admin').length;

  const stats = [
    { label: 'Toplam kullanıcı', value: users.length, icon: UsersIcon },
    { label: 'Yönetici sayısı', value: adminCount, icon: ShieldIcon },
  ];

  return (
    <div>
      <h1 className="text-xl font-semibold text-ink">Panel</h1>
      <p className="mt-1 text-sm text-muted">
        NeHarcadım Firebase projesine (gider-takip-c8dac) genel bakış.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-black/5 bg-white p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-ink">{value}</p>
            <p className="text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>

      <Link
        href="/admin/kullanicilar"
        className="mt-6 inline-flex items-center rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
      >
        Kullanıcıları yönet →
      </Link>
    </div>
  );
}
