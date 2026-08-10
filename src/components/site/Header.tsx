import Image from 'next/image';
import Link from 'next/link';
import { APP_NAME, APP_STORE_URL } from '@/lib/config';

export function SiteHeader() {
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-5xl pointer-events-auto">
        <div className="glass-nav rounded-full px-4 py-2.5 sm:px-6 flex items-center justify-between transition-all duration-300">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative overflow-hidden rounded-[10px] shadow-md shadow-accent/20 transition-transform group-hover:scale-105">
              <Image
                src="/app-icon.png"
                alt={`${APP_NAME} ikonu`}
                width={34}
                height={34}
                className="object-cover"
              />
            </div>
            <span className="text-[17px] font-extrabold tracking-tight text-slate-900 group-hover:text-accent transition-colors">
              {APP_NAME}
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-2 sm:gap-6 text-sm font-semibold text-slate-600">
            <Link
              href="/#ozellikler"
              className="hidden sm:inline-block px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-black/5 transition"
            >
              Özellikler
            </Link>
            <Link
              href="/#sss"
              className="hidden sm:inline-block px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-black/5 transition"
            >
              SSS
            </Link>
            <Link
              href="/gizlilik-politikasi"
              className="hidden md:inline-block px-3 py-1.5 rounded-full hover:text-slate-900 hover:bg-black/5 transition"
            >
              Gizlilik
            </Link>
            <a
              href={APP_STORE_URL || '#indir'}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md shadow-accent/30 transition-all hover:bg-accent/90 hover:scale-105 active:scale-95"
            >
              <span>Uygulamayı İndir</span>
              <span className="text-white/80 text-xs">↓</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
