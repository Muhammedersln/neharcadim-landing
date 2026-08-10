'use client';

import { useEffect, useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, TrashIcon } from '@/components/icons';
import { formatDate, formatTRY } from '@/lib/format';

type UserRow = {
  uid: string;
  email: string | null;
  role: 'user' | 'admin';
  createdAt: string | null;
  stats: { count: number; total: number };
};

type ApiResponse = { users: UserRow[]; total: number; page: number; pageSize: number };

const PAGE_SIZE = 20;

export function UsersTable() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    let cancelled = false;

    // Firebase Admin route'undan kullanıcı listesini çeker. setState çağrıları
    // kasıtlı olarak effect gövdesinin senkron kısmında değil, promise
    // callback'leri içinde yapılıyor (react-hooks/set-state-in-effect).
    Promise.resolve()
      .then(() => {
        if (cancelled) return undefined;
        setLoading(true);
        setError(null);
        const params = new URLSearchParams({ page: String(page), pageSize: String(PAGE_SIZE) });
        if (debouncedQuery) params.set('q', debouncedQuery);
        return fetch(`/api/admin/users?${params.toString()}`);
      })
      .then((res) => {
        if (!res) return undefined;
        if (!res.ok) throw new Error('Kullanıcılar yüklenemedi');
        return res.json() as Promise<ApiResponse>;
      })
      .then((json) => {
        if (json && !cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setError('Kullanıcılar yüklenirken bir hata oluştu');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, page, refreshKey]);

  async function handleToggleRole(user: UserRow) {
    const nextRole = user.role === 'admin' ? 'user' : 'admin';
    const verb = nextRole === 'admin' ? 'yönetici yapmak' : 'yönetici yetkisini kaldırmak';
    if (!window.confirm(`${user.email} kullanıcısını ${verb} istediğine emin misin?`)) return;

    setBusyUid(user.uid);
    try {
      const res = await fetch(`/api/admin/users/${user.uid}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: nextRole }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        alert(body.error ?? 'İşlem başarısız oldu');
        return;
      }
      setRefreshKey((k) => k + 1);
    } finally {
      setBusyUid(null);
    }
  }

  async function handleDelete(user: UserRow) {
    const confirmed = window.confirm(
      `${user.email} hesabını ve TÜM verilerini (${user.stats.count} işlem) kalıcı olarak silmek istediğine emin misin? Bu işlem geri alınamaz.`
    );
    if (!confirmed) return;

    setBusyUid(user.uid);
    try {
      const res = await fetch(`/api/admin/users/${user.uid}`, { method: 'DELETE' });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        alert(body.error ?? 'İşlem başarısız oldu');
        return;
      }
      setRefreshKey((k) => k + 1);
    } finally {
      setBusyUid(null);
    }
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <div className="rounded-2xl border border-black/5 bg-white">
      <div className="flex items-center gap-2 border-b border-black/5 px-4 py-3">
        <SearchIcon className="h-4 w-4 text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="E-posta ile ara…"
          className="w-full text-sm text-ink outline-none placeholder:text-muted"
        />
      </div>

      {error && <p className="px-4 py-3 text-sm text-red-600">{error}</p>}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-black/5 text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3 font-medium">E-posta</th>
              <th className="px-4 py-3 font-medium">Rol</th>
              <th className="px-4 py-3 font-medium">Kayıt tarihi</th>
              <th className="px-4 py-3 font-medium">İşlem</th>
              <th className="px-4 py-3 font-medium">Toplam harcama</th>
              <th className="px-4 py-3 font-medium" />
            </tr>
          </thead>
          <tbody>
            {loading && !data && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  Yükleniyor…
                </td>
              </tr>
            )}
            {data?.users.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  Kullanıcı bulunamadı
                </td>
              </tr>
            )}
            {data?.users.map((user) => (
              <tr key={user.uid} className="border-b border-black/5 last:border-0">
                <td className="px-4 py-3 text-ink">{user.email ?? '—'}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.role === 'admin'
                        ? 'bg-accent/10 text-accent'
                        : 'bg-black/5 text-ink-soft'
                    }`}
                  >
                    {user.role === 'admin' ? 'Yönetici' : 'Kullanıcı'}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-soft">{formatDate(user.createdAt)}</td>
                <td className="px-4 py-3 text-ink-soft">{user.stats.count}</td>
                <td className="px-4 py-3 text-ink-soft">{formatTRY(user.stats.total)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleToggleRole(user)}
                      disabled={busyUid === user.uid}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-soft ring-1 ring-black/10 transition hover:bg-black/5 disabled:opacity-50"
                    >
                      {user.role === 'admin' ? 'Yöneticiliği al' : 'Yönetici yap'}
                    </button>
                    <button
                      onClick={() => handleDelete(user)}
                      disabled={busyUid === user.uid}
                      className="rounded-lg p-1.5 text-red-600 ring-1 ring-red-100 transition hover:bg-red-50 disabled:opacity-50"
                      aria-label="Hesabı sil"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data && data.total > 0 && (
        <div className="flex items-center justify-between border-t border-black/5 px-4 py-3 text-sm text-muted">
          <span>
            {data.total} kullanıcı · Sayfa {page} / {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-black/10 transition hover:bg-black/5 disabled:opacity-40"
              aria-label="Önceki sayfa"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="flex h-8 w-8 items-center justify-center rounded-lg ring-1 ring-black/10 transition hover:bg-black/5 disabled:opacity-40"
              aria-label="Sonraki sayfa"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
