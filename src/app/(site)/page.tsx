'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PhoneMockup } from '@/components/site/PhoneMockup';
import {
  BellIcon,
  CurrencyIcon,
  LockIcon,
  ShieldIcon,
  TagIcon,
  TargetIcon,
  WidgetIcon,
} from '@/components/icons';
import { APP_NAME, APP_STORE_URL } from '@/lib/config';
import { CATEGORIES, PRESET_PACKAGES } from '@/lib/brand';

const BENTO_FEATURES = [
  {
    icon: TagIcon,
    title: 'Akıllı Kategori Kırılımı',
    desc: 'Market, yemek, ulaşım, fatura ve abonelikler... Her harcaman saniyeler içinde doğru kategoriye kaydedilir ve grafiklerle analiz edilir.',
    badge: 'Otomatik Analiz',
  },
  {
    icon: TargetIcon,
    title: 'Kategori & Toplam Bütçe Limitleri',
    desc: 'Haftalık veya aylık limit koy. Limitine yaklaştığında ya da aştığında anında bildirim al.',
    badge: 'Bütçe Uyarıları',
  },
  {
    icon: CurrencyIcon,
    title: 'TL, USD, EUR Gösterimi',
    desc: 'Tüm harcamaların TL olarak tutulur, istediğin an tek tıkla Amerikan Doları veya Euro bazında takip edebilirsin.',
    badge: 'Canlı Kur',
  },
  {
    icon: WidgetIcon,
    title: 'iOS Ana Ekran Widget’ı',
    desc: 'Uygulamayı açmadan bu haftaki ve bu ayki toplam harcamanı doğrudan iOS ana ekranından izle.',
    badge: 'iOS Widget',
  },
  {
    icon: BellIcon,
    title: 'Sessiz & Akıllı Bildirimler',
    desc: 'Günlük harcama özetin ve bütçe aşımı uyarıları cihazında tamamen sessiz ve sana özel çalışır.',
    badge: 'Akıllı Hatırlatıcı',
  },
  {
    icon: ShieldIcon,
    title: '%100 Veri Gizliliği',
    desc: 'Reklam veya takip yazılımı yok. Verilerin kendi hesabında saklanır; dilediğin an tek tıkla kalıcı olarak silebilirsin.',
    badge: 'Sıfır İzleyici',
  },
];

const FAQ = [
  {
    q: `${APP_NAME} ücretsiz mi?`,
    a: 'Evet, uygulamanın tüm temel özellikleri tamamen ücretsizdir ve herhangi bir reklam içermez.',
  },
  {
    q: 'Verilerim nerede saklanıyor?',
    a: 'Hesabınla giriş yaptığında verilerin güvenli Firebase sunucularında yalnızca senin erişebileceğin şekilde şifreli tutulur. Kayıtların önce telefonuna yazılır, internet olmasa da uygulama çalışır. Fiş fotoğrafların hiçbir zaman telefonundan çıkmaz.',
  },
  {
    q: 'Hesabımı ve verilerimi tamamen silebilir miyim?',
    a: 'Evet. Ayarlar menüsünden tek dokunuşla hesabını, tüm harcama kayıtlarını, limitlerini ve özel kategorilerini kalıcı olarak silebilirsin.',
  },
  {
    q: 'Reklam veya üçüncü taraf takibi var mı?',
    a: 'Kesinlikle hayır. Uygulamada herhangi bir reklam ağı, analitik takipçisi veya profil oluşturma yazılımı bulunmaz.',
  },
  {
    q: 'Widget nasıl çalışıyor?',
    a: 'iOS ana ekranınıza ekleyeceğiniz Ne Harcadım? widget’ı, uygulamayı hiç açmadan bu haftalık ve bu aylık harcamanızı canlı günceller.',
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="mesh-bg min-h-screen pt-20">
      {/* Ambient Light Orbs */}
      <div className="mesh-glow-1" />
      <div className="mesh-glow-2" />

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden pt-12 sm:pt-20 pb-20 lg:pb-32">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Sol Kolon - Başlık & CTA */}
          <div className="lg:col-span-7 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold tracking-wide text-slate-700">
                iOS için Ücretsiz · Sıfır Reklam
              </span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
              Nereye ne kadar
              <br />
              <span className="bg-gradient-to-r from-accent via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                harcadığını bil.
              </span>
            </h1>

            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg font-medium leading-relaxed text-slate-600">
              <strong className="text-slate-900">{APP_NAME}</strong>; harcamalarını saniyeler içinde kategorilere ayırır, bütçe limitleri koyar ve limitini aştığında seni uyarır. Sade, ultra hızlı ve tamamen sana özel.
            </p>

            {/* Indir & Keşfet Butonları */}
            <div id="indir" className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              {APP_STORE_URL ? (
                <a
                  href={APP_STORE_URL}
                  className="inline-flex items-center gap-3 rounded-2xl bg-slate-900 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-slate-900/20 transition-all hover:bg-slate-800 hover:scale-105 active:scale-95"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-13.8 69.5-34.3z"/>
                  </svg>
                  <span>App Store’dan İndir</span>
                </a>
              ) : (
                <div className="inline-flex items-center gap-3 rounded-2xl bg-slate-900/90 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-slate-900/10 backdrop-blur-md">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512">
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-13.8 69.5-34.3z"/>
                  </svg>
                  <span>Yakında App Store’da</span>
                </div>
              )}
              <a
                href="#ozellikler"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/70 border border-white/80 px-6 py-4 text-sm font-bold text-slate-700 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:scale-105"
              >
                <span>Özellikleri Keşfet</span>
                <span>→</span>
              </a>
            </div>

            {/* Özellik Pilleri */}
            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> Kategori Bazlı Bütçe
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> TL / USD / EUR Gösterimi
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-emerald-500">✓</span> iOS Ana Ekran Widget'ı
              </span>
            </div>
          </div>

          {/* Sağ Kolon - Dual Floating Phone Mockups */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Soft Glow behind phones */}
            <div className="absolute w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative flex gap-4 sm:gap-6 justify-center items-center">
              <div className="w-40 sm:w-52 animate-float-slow">
                <PhoneMockup
                  src="/screenshots/1.png"
                  alt={`${APP_NAME} özet ekranı`}
                  priority
                />
              </div>
              <div className="w-40 sm:w-52 translate-y-8 animate-float-delay">
                <PhoneMockup
                  src="/screenshots/2.png"
                  alt={`${APP_NAME} işlemler ekranı`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENTO GRID FEATURES ── */}
      <section id="ozellikler" className="mx-auto max-w-6xl px-6 py-20 sm:py-28 relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-accent">
            Üstün Özellikler
          </span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
            Bütçeni kontrol etmek hiç bu kadar pratik olmamıştı.
          </h2>
          <p className="mt-4 text-base sm:text-lg font-medium text-slate-600">
            Karmaşık finansal tablolar yok — harcamanı gir, kategorilendir ve limitini canlı izle.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENTO_FEATURES.map(({ icon: Icon, title, desc, badge }) => (
            <div
              key={title}
              className="glass-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-white/90 relative overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 bg-black/5 px-3 py-1 rounded-full">
                  {badge}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── KATEGORİ STRIP ── */}
      <section className="border-y border-slate-200/50 bg-white/50 backdrop-blur-xl py-14">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Varsayılan Akıllı Kategoriler
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((c) => (
              <div
                key={c.id}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/90 border border-white/80 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur-md transition hover:scale-105"
              >
                <span
                  className="h-3 w-3 rounded-full shadow-sm"
                  style={{ backgroundColor: c.color }}
                />
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HAZIR BÜTÇE PAKETLERİ ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-accent">
            Tek Dokunuşla Başla
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Hazır Bütçe Paketleri
          </h2>
          <p className="mt-4 text-base font-medium text-slate-600">
            Sıfırdan limit hesaplamana gerek yok — sana uygun paketi seç, istersen sonra tek tıkla özelleştir.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {PRESET_PACKAGES.map((p) => (
            <div
              key={p.id}
              className="glass-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/90"
            >
              <div className="text-3xl">{p.emoji}</div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{p.name}</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SCREENSHOT GALLERY ── */}
      <section className="border-y border-slate-200/50 bg-white/40 backdrop-blur-xl py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Uygulamadan Canlı Görüntüler
            </h2>
            <p className="mt-3 text-base font-medium text-slate-600">
              iOS için tasarlanmış temiz, akıcı ve insan odaklı arayüz.
            </p>
          </div>

          <div className="mt-14 flex gap-6 overflow-x-auto pb-6 no-scrollbar">
            {['1', '2', '3', '4', '5', '6', '7'].map((n) => (
              <div key={n} className="w-44 sm:w-56 flex-none transition-transform duration-300 hover:scale-105">
                <PhoneMockup src={`/screenshots/${n}.png`} alt={`${APP_NAME} ekran görüntüsü ${n}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GİZLİLİK ÇAĞRISI (PRIVACY CALLOUT) ── */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="glass-card-strong mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <LockIcon className="h-7 w-7" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Gizlilik bir seçenek değil, temel hakkınızdır
          </h2>

          <p className="max-w-2xl text-base font-medium leading-relaxed text-slate-600">
            Üçüncü taraf reklam ağları, veri satıcıları veya analitik takipçileri kullanmıyoruz. Harcamalarınız yalnızca kendi hesabınızda güvenle saklanır — istediğiniz an tek dokunuşla verilerinizi kalıcı olarak silebilirsiniz.
          </p>

          <Link
            href="/gizlilik-politikasi"
            className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
          >
            <span>Gizlilik Politikasını İnceleyin</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* ── SSS (ACCORDION FAQ) ── */}
      <section id="sss" className="border-t border-slate-200/50 bg-white/50 backdrop-blur-xl py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent">
              Merak Edilenler
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Sıkça Sorulan Sorular
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {FAQ.map(({ q, a }, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={q}
                  className="glass-card rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-accent transition-colors"
                  >
                    <span className="text-base sm:text-lg">{q}</span>
                    <span className="text-xl text-slate-400 font-normal">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm font-medium leading-relaxed text-slate-600 border-t border-slate-200/40">
                      {a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
