import type { Metadata } from 'next';
import Image from 'next/image';
import { LoginForm } from '@/components/admin/LoginForm';
import { APP_NAME } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Yönetici Girişi',
};

export default function AdminLoginPage() {
  return (
    <div className="brand-gradient-bg flex min-h-screen items-center justify-center px-6">
      <div className="glass-card w-full max-w-sm rounded-2xl p-8">
        <div className="flex items-center gap-2.5">
          <Image
            src="/app-icon.png"
            alt={`${APP_NAME} ikonu`}
            width={32}
            height={32}
            className="rounded-[9px]"
          />
          <span className="text-base font-semibold text-ink">{APP_NAME} Yönetici</span>
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          Yönetici hesabınla giriş yap.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
