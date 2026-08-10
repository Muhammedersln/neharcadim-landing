# NeHarcadım — Landing + Admin

Next.js (App Router) uygulaması: `NeHarcadım` mobil uygulamasının tanıtım sayfası,
gizlilik politikası/kullanım koşulları ve mevcut Firebase projesine
(`gider-takip-c8dac`) bağlı bir yönetici (admin) paneli.

## Geliştirme

```bash
npm install
npm run dev
```

`http://localhost:3000` — landing sayfası
`http://localhost:3000/admin/login` — yönetici girişi

## Firebase Admin SDK kurulumu (admin panel için gerekli)

Admin panel (kullanıcı listesi/rol yönetimi/hesap silme), mobil uygulamayla aynı
Firebase projesine sunucu tarafından erişmek için bir **servis hesabı** (service
account) kullanır. Bu anahtar gizlidir, asla commit edilmemeli veya paylaşılmamalıdır.

1. [Firebase Console](https://console.firebase.google.com) → `gider-takip-c8dac`
   projesi → **Project settings** (dişli ikonu) → **Service accounts** sekmesi.
2. **Generate new private key** butonuna tıkla → bir `.json` dosyası iner.
3. Bu repodaki `.env.local.example` dosyasını `.env.local` olarak kopyala ve
   indirdiğin JSON'daki değerlerle doldur:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`
   - `private_key` → `FIREBASE_PRIVATE_KEY` (satır sonlarını `\n` olarak, tırnak
     içinde bırak — JSON'daki hali zaten böyledir, doğrudan kopyalayabilirsin)
4. İndirdiğin `.json` dosyasını **sil veya güvenli bir yerde sakla** — repoya
   eklemene gerek yok, `.env.local` zaten `.gitignore` içinde.

## Bir kullanıcıyı yönetici yapmak (ilk admin hesabı)

Panelde "Yönetici yap" butonunu kullanmak için önce en az bir yönetici hesabı
gerekir. Mobil uygulamadan normal bir hesap oluşturduktan sonra, Firebase
Console → Firestore Database → `users/{uid}` belgesinde `role` alanını elle
`"admin"` yap. Bundan sonraki tüm rol değişiklikleri panel üzerinden yapılabilir.

## Yapı

- `src/app/(site)/` — herkese açık sayfalar: landing (`/`), `/gizlilik-politikasi`,
  `/kullanim-kosullari`.
- `src/app/admin/` — yönetici paneli. `/admin/login` herkese açık; `(protected)`
  route grubu altındaki her şey `src/proxy.ts` (Next.js 16'da "Proxy", eski adıyla
  Middleware) ve `src/lib/session.ts::verifyAdminSession()` ile korunur.
- `src/app/api/admin/` — oturum ve kullanıcı yönetimi Route Handler'ları.
- `src/lib/firebase-admin.ts` — sunucu-only Firebase Admin SDK istemcisi.
- `src/lib/config.ts` — `APP_STORE_URL`, `CONTACT_EMAIL` gibi kolayca
  değiştirilebilecek sabitler (uygulama App Store'a çıkınca `APP_STORE_URL`'i
  güncelle).

## Dağıtım (deploy)

Vercel önerilir. Ortam değişkenlerini (`FIREBASE_PROJECT_ID`,
`FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) proje ayarlarına eklemeyi unutma.
