import type { Metadata } from 'next';
import { UsersTable } from '@/components/admin/UsersTable';

export const metadata: Metadata = { title: 'Kullanıcılar' };

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-ink">Kullanıcılar</h1>
      <p className="mt-1 text-sm text-muted">
        Kayıtlı kullanıcıları ara, rollerini yönet veya hesaplarını sil.
      </p>
      <div className="mt-6">
        <UsersTable />
      </div>
    </div>
  );
}
