import Image from 'next/image';
import Link from 'next/link';
import { APP_NAME, CONTACT_EMAIL } from '@/lib/config';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/60 bg-white/40 backdrop-blur-xl py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/app-icon.png"
                alt={`${APP_NAME} ikonu`}
                width={28}
                height={28}
                className="rounded-lg shadow-sm"
              />
              <span className="text-base font-bold tracking-tight text-slate-900">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-xs font-medium text-slate-500">
              © {currentYear} {APP_NAME}. Tüm hakları saklıdır. iOS için özel geliştirilmiştir.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-600">
            <Link href="/#ozellikler" className="hover:text-accent transition">
              Özellikler
            </Link>
            <Link href="/#sss" className="hover:text-accent transition">
              SSS
            </Link>
            <Link href="/gizlilik-politikasi" className="hover:text-accent transition">
              Gizlilik Politikası
            </Link>
            <Link href="/kullanim-kosullari" className="hover:text-accent transition">
              Kullanım Koşulları
            </Link>
            {CONTACT_EMAIL && (
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="hover:text-accent transition text-slate-500 font-normal"
              >
                İletişim
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
