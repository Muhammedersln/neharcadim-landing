import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { verifyAdminSession } from '@/lib/session';
import { LogoutButton } from '@/components/admin/LogoutButton';
import { ChartIcon, UsersIcon } from '@/components/icons';
import { APP_NAME } from '@/lib/config';

const NAV = [
  { href: '/admin', label: 'Panel', icon: ChartIcon },
  { href: '/admin/kullanicilar', label: 'Kullanıcılar', icon: UsersIcon },
];

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await verifyAdminSession();
  if (!admin) redirect('/admin/login');

  return (
    <div className="flex min-h-screen bg-[#f7f8fa]">
      <aside className="hidden w-60 flex-none border-r border-black/5 bg-white sm:block">
        <div className="flex items-center gap-2.5 px-5 py-5">
          <Image
            src="/app-icon.png"
            alt={`${APP_NAME} ikonu`}
            width={28}
            height={28}
            className="rounded-[8px]"
          />
          <span className="text-sm font-semibold text-ink">{APP_NAME} Yönetici</span>
        </div>
        <nav className="space-y-1 px-3">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-black/5 hover:text-ink"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-black/5 bg-white px-6 py-4">
          <p className="text-sm text-muted">{admin.email}</p>
          <LogoutButton />
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
