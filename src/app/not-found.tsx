import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/site/Header';
import { SiteFooter } from '@/components/site/Footer';
import { SearchIcon } from '@/components/icons';
import { APP_NAME, APP_STORE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Sayfa Bulunamadı',
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mesh-bg min-h-screen pt-20 flex items-center">
          <div className="mesh-glow-1" />
          <div className="mesh-glow-2" />

          <section className="relative w-full py-20">
            <div className="mx-auto max-w-2xl px-6 text-center">
              <div className="glass-card-strong mx-auto flex h-20 w-20 items-center justify-center rounded-3xl animate-float-slow">
                <SearchIcon className="h-9 w-9 text-accent" />
              </div>

              <p className="mt-8 text-7xl sm:text-8xl font-black tracking-tight bg-gradient-to-r from-accent via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                404
              </p>

              <h1 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Bu sayfayı bulamadık
              </h1>
              <p className="mt-4 text-base font-medium leading-relaxed text-slate-600">
                Aradığın sayfa taşınmış, silinmiş olabilir ya da hiç var olmadı.
                Ama merak etme, harcamalarını takip etmeye buradan devam edebilirsin.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-slate-900/20 transition-all hover:bg-slate-800 hover:scale-105 active:scale-95"
                >
                  <span>Ana Sayfaya Dön</span>
                </Link>

                {APP_STORE_URL && (
                  <a
                    href={APP_STORE_URL}
                    className="inline-flex items-center gap-3 rounded-2xl bg-white/70 border border-white/80 px-6 py-4 text-sm font-bold text-slate-700 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:scale-105"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512">
                      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-13.8 69.5-34.3z" />
                    </svg>
                    <span>{APP_NAME}’ı İndir</span>
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
