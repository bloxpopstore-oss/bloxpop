# Brand Handoff — My Velora (`mv`)

Dokumen ini menjadi panduan resmi identitas visual, arsitektur UI, aturan copywriting, serta checklist replikasi untuk **My Velora** (platform top up game direct seller: **Roblox**, **Mobile Legends: Bang Bang**, **Free Fire**, **PUBG Mobile**, dan **EA SPORTS FC™ Mobile**), yang selaras dengan sistem desain **Myvelora Store**.

---

## 1. Ringkasan Brand (Brand Identity Overview)

- **Nama Brand:** My Velora (`mv`)
- **Domain Produksi:** `https://www.myvelorastore1.com`
- **Posisi Produk:** Layanan top up game direct seller yang cepat, aman tanpa password akun, dan terhubung langsung dengan CS Admin via WhatsApp & notifikasi Telegram.
- **Arah Estetika:** *Editorial Minimalist, Light Mode First*
  - Kanvas publik dominan hangat & bersih (**Ivory** `#FBF7F4` + **White** `#FFFFFF`).
  - Jangkar identitas brand menggunakan **Deep Plum** (`#47023B`) pada header, footer, tombol utama, dan tipografi inti.
  - Aksen **Accent Pink** (`#FA3890`) dipakai secara terkendali untuk highlight, siku sudut geometris, dan tombol CTA di atas permukaan Deep Plum.
- **Prinsip Visual Inti:**
  - Bersih, rapi, dan *mobile-first* tanpa ornamen berlebihan.
  - **Tanpa emotikon/ikon blink-sparkle bertebaran** di judul section, pill, atau kartu katalog (sparkle hanya ada pada aset logo resmi `mv`).

---

## 2. Logo Resmi (`mv`), Favicon & Aturan Pemakaian

### Daftar Aset di Repository
- **Logo Brand:**
  - `public/brand/myvelora-logo.png` — Monogram resmi `mv` transparan (untuk header, footer, dan login admin)
  - `public/brand/myvelora-logo-full.jpg` — Aset logo penuh
- **Favicon & Web App Manifest:**
  - `public/favicon.ico`, `public/favicon-16x16.png`, `public/favicon-32x32.png`
  - `public/apple-touch-icon.png` (`180x180`)
  - `public/android-chrome-192x192.png`, `public/android-chrome-512x512.png`
  - `public/site.webmanifest` (`name: "My Velora"`, `theme_color: "#47023B"`, `background_color: "#47023B"`)
  - `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`
- **Komponen React:** `src/components/ui/MyVeloraLogo.tsx`

### Aturan Pemakaian Logo
1. **Bentuk Resmi:** Monogram huruf kecil `mv` putih (`#FFFFFF`) berbentuk *rounded italic* dengan satu sparkle `#FA3890` di ujung kanan atas huruf `v`.
2. **Permukaan Gelap (`surface="dark"`, misal `Navbar` & `Footer` berlatar `#47023B`):**
   - Tampilkan **hanya logo `mv`** langsung di atas latar `#47023B` — **tanpa** teks tambahan `"MY VELORA"` di sampingnya dan tanpa kotak/border tambahan.
3. **Permukaan Terang (`surface="light"`, misal halaman `/admin/login`):**
   - Bungkus logo `mv` di dalam container/badge membulat berlatar **Deep Plum (`#47023B`)** (`rounded-xl bg-[#47023B] px-3 py-1.5`) agar tetap kontras.
4. **Larangan:**
   - Dilarang meregangkan (*stretch*), memutar (*rotate*), mengubah warna monogram/sparkle, atau menambahkan drop shadow/glow neon di sekitar logo.
   - Dilarang menduplikasi ikon sparkle dari logo untuk dekorasi section header.

---

## 3. Palet Warna & Aturan Kontras (`src/app/globals.css`)

| Token / CSS Variable | HEX | Peran | Penggunaan yang Diizinkan |
| :--- | :--- | :--- | :--- |
| **Deep Plum** (`--color-plum`, `--primary`) | `#47023B` | Brand Anchor & Teks Utama | Latar `Navbar`, `Footer`, `AdminHeader`, tombol CTA utama, dan teks heading/isi di atas Ivory/White. |
| **Plum Hover** (`--color-plum-hover`) | `#5E074F` | Hover State | Hover tombol CTA `#47023B` dan border header/footer gelap. |
| **Plum Muted** (`--color-plum-muted`, `--muted-foreground`) | `#6E3B65` | Teks Sekunder | Subjudul, label helper, deskripsi langkah, dan metadata pendukung. |
| **Accent Pink** (`--color-pink`) | `#FA3890` | Highlight & Aksen | Sparkle logo resmi, tombol utama di atas `#47023B` (misal CTA Navbar), progress bar, siku sudut `.mv-corner-frame`, dan border hover aksen. |
| **Soft Blush** (`--color-blush`, `--secondary`) | `#F5D5E3` | Surface Sekunder | Pill/badge lembut, hover tint, dan highlight komponen sekunder. |
| **Blush Soft** (`--color-blush-soft`) | `#FAF0F5` | Tint Kartu & Callout | Latar callout panduan/konfirmasi, ikon container, FAQ section tint, dan summary box. |
| **Ivory** (`--color-ivory`, `--background`) | `#FBF7F4` | Page Background | Latar kanvas utama seluruh halaman publik dan admin. |
| **White** (`--color-surface`, `--card`) | `#FFFFFF` | Card & Input Surface | Kartu konten, form checkout, kartu testimoni, dan teks kontras tinggi di atas `#47023B`. |
| **Border** (`--border`) | `#EAD6E0` | Garis Pemisah | Border halus kartu, divider mobile, dan bingkai input. |
| **Input** (`--input`) | `#E2C6D5` | Border Input | Garis batas field form default. |
| **Destructive** (`--destructive`) | `#C81E4A` | Error & Peringatan Kritis | Pesan error validasi dan aksi destruktif. |
| **Success** (`--success`) | `#00b869` | Indikator Terverifikasi | Status sukses/terverifikasi (dipadukan dengan surface `bg-emerald-50` & teks `text-emerald-700`/`900`). |

### Aturan Kontras Wajib
- **Di atas Ivory (`#FBF7F4`) / White (`#FFFFFF`):** Gunakan **Deep Plum (`#47023B`)** untuk heading & teks utama, serta **Plum Muted (`#6E3B65`)** untuk teks sekunder.
- **Di atas Deep Plum (`#47023B`):** Gunakan **White (`#FFFFFF`)** untuk teks navigasi/isi dan **Accent Pink (`#FA3890`)** untuk aksen tombol atau highlight hover.
- **Larangan Keras:** Jangan gunakan **Accent Pink (`#FA3890`)** sebagai warna teks kecil (*body copy*) di atas latar White (`#FFFFFF`) atau Ivory (`#FBF7F4`) karena rasio kontrasnya rendah.

---

## 4. Tipografi & Utility CSS (`src/app/layout.tsx` & `src/app/globals.css`)

- **Heading (`--font-heading`):** **Montserrat**
  - Dimuat di `src/app/layout.tsx` sebagai *variable font* standar (`subsets: ["latin"]`, `variable: "--font-montserrat"`, `display: "swap"`) **tanpa** array `weight` atau `style` agar kompatibel dengan `@next/font/google` pada Next.js 15 di server build Vercel.
- **Body & UI (`--font-body`):** **Poppins**
  - Weights: `400`, `500`, `600`, `700`.
- **Signature Utility Classes:**
  - `.mv-heading-italic`: `Montserrat` ExtraBold (`800`), `italic`, `uppercase`, `letter-spacing: -0.02em`, `line-height: 1.05` untuk headline editorial section (`PILIH GAME & TOP UP`, `STATUS PESANAN`, `PERTANYAAN UMUM`).
  - `.mv-corner-frame`: Bingkai putih berbatas `#EAD6E0` dengan siku sudut **Accent Pink (`#FA3890`)** `2.5px` di kiri-atas dan kanan-bawah.

---

## 5. Pola UI & Fitur Utama Storefront My Velora

1. **Navbar & Footer (`Navbar.tsx`, `Footer.tsx`)**
   - Latar penuh **Deep Plum (`#47023B`)**, logo `mv` bersih (`MyVeloraLogo`), tombol **Lacak Order** (`/cek-order`), dan tombol CTA utama **Top Up** berlatar `#FA3890`.
2. **Hero & Katalog Game (`HeroSection.tsx`, `GameCatalogGrid.tsx`)**
   - Kanvas Ivory `#FBF7F4` dengan headline Deep Plum `#47023B`.
   - Grid 5 game (`ROBLOX`, `MOBILE LEGENDS`, `FREE FIRE`, `PUBG MOBILE`, `FC MOBILE`) dengan gradien Deep Plum di bagian bawah, aksen siku sudut `#FA3890`, dan tombol panah bulat (`ArrowRight`) tanpa ikon sparkle.
3. **Metode Pembayaran Resmi (`PaymentStrip.tsx`, `PaymentLogos.tsx`)**
   - Dibungkus dalam card putih `rounded-2xl border-[#EAD6E0]` di atas kanvas `#FBF7F4`.
   - Di layar mobile, header rata kiri + garis pemisah tipis (`h-px`) di atas deretan badge pembayaran yang seragam (`h-10 min-w-[64px]`).
4. **Checkout 5 Langkah (`DynamicCheckoutWizard.tsx`, `Step3Payment.tsx`, `Step4UploadProof.tsx`, `Step5Success.tsx`)**
   - **Step 1:** Pilih nominal/paket item.
   - **Step 2 (Validasi Akun Live via `POST /api/game/validate`):**
     - Input `ID` dan `Server` (untuk MLBB) tampil 2 kolom sejajar di `sm:` ke atas.
     - Debounce `700ms` dengan `AbortController`:
       - **Roblox:** API resmi `users.roblox.com` + avatar `thumbnails.roblox.com` (memblokir submit hanya jika API resmi menyatakan `not_found`).
       - **MLBB & Free Fire:** API komunitas *non-blocking* (menampilkan nickname + region bila tersedia; tetap mengizinkan checkout bila API sedang `unavailable`).
       - **PUBG Mobile & FC Mobile:** Validasi format ID (`format_only`).
   - **Step 3 (Pembayaran & QRIS Interaktif via `QrisDisplay.tsx`):**
     - QRIS dari Admin Settings dapat diklik/diperbesar melalui modal lightbox (`Perbesar QRIS`) dan diunduh langsung (`Download QRIS`).
   - **Step 4 (Upload Bukti Bayar Zero-Storage):**
     - Mengirim `file`, `orderId`, dan `proofToken` ke `/api/upload`.
     - File bukti transfer dikirim langsung *in-memory* ke Telegram Admin (`sendPhoto`) tanpa disimpan ke disk Vercel maupun Supabase Storage (`paymentProof` di DB hanya mencatat `"telegram"`).
   - **Step 5 (Sukses & Konfirmasi WhatsApp):**
     - Menampilkan ringkasan order + kotak arahan **Chat Admin via WhatsApp** dengan template pesan otomatis (mengambil nomor `admin_whatsapp` dari `/admin/settings`). Jika nomor WA belum diisi di Admin Settings, tombol `Cek status pesanan` otomatis menjadi CTA utama.
5. **Lacak Pesanan (`/cek-order`, `OrderTracker.tsx`, `src/lib/hardcoded-orders.ts`)**
   - Pencarian membaca daftar kode hardcode per game (`RBX-121712-ORDER`, `MLB-121712-ORDER`, `FF-121712-ORDER`, `PBG-121712-ORDER`, `FCM-121712-ORDER`) secara *case-insensitive*.
   - Menampilkan status `Pending`, keterangan aktivasi (`Rp. 99,123`), dan `QrisDisplay` dinamis dari Admin Settings (tanpa menampilkan jumlah item, total harga, waktu order, dan tanpa menaruh kode asli di placeholder input).
6. **Admin Portal (`/admin`)**
   - Header **Deep Plum (`#47023B`)** dengan logo `mv` dan kanvas **Ivory (`#FBF7F4`)**.
   - Upload aset toko (QRIS & banner) disimpan ke Supabase Storage bucket public bernama `assets`.

---

## 6. Gaya Bahasa & Copywriting (Brand Voice)

- **Bahasa Publik:** Bahasa Indonesia yang jelas, sopan, langsung ke inti, dan ramah pengguna mobile.
- **Pilar Kepercayaan yang Ditonjolkan:**
  - Direct seller resmi & legal.
  - **100% tanpa password akun** (hanya butuh Username / User ID).
  - Transparan (kode cek unik per order, CS WhatsApp responsif pada jam operasional).
- **Hindari:** Kalimat marketing AI yang bertele-tele, klaim palsu, atau label harga/metode bayar statis yang tidak sinkron dengan konfigurasi Admin.

---

## 7. Checklist Handoff & Replikasi Brand

Saat mereplikasi brand **My Velora** ke sub-project baru atau onboarding developer baru:

1. **Salin Aset & Token Desain:**
   - Folder `public/brand/`, seluruh file favicon di `public/` dan `src/app/`, `public/site.webmanifest`
   - `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/MyVeloraLogo.tsx`, `src/components/ui/QrisDisplay.tsx`
2. **Environment Variables Wajib (Isi di `.env` & Hosting — Jangan Commit ke Git):**
   - `DATABASE_URL` (PostgreSQL / Supabase Transaction Pooler)
   - `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` (dengan bucket public `assets` aktif)
   - `ADMIN_JWT_SECRET` (minimal 32 karakter), `ADMIN_USERNAME`, `ADMIN_PASSWORD`
   - `TELEGRAM_BOT_TOKEN` & `TELEGRAM_ADMIN_CHAT_ID`
   - `NEXT_PUBLIC_APP_URL` (opsional; isi URL produksi saat deploy)
3. **Inisialisasi Database & Verifikasi:**
   - `npx drizzle-kit push` — membuat skema tabel di database baru
   - `npm run db:seed` — mengisi akun admin & konfigurasi awal dari environment
   - `npx tsc --noEmit` & `npm run build` — memastikan typecheck dan build Next.js bersih
4. **Checklist Deploy (Vercel + Cloudflare):**
   - Pastikan **Framework Preset** di Vercel diset ke **`Next.js`** (bukan `Other`).
   - Pastikan seluruh Environment Variables di atas sudah disalin ke **Vercel → Settings → Environment Variables**.
   - Untuk custom domain di Cloudflare, set **Proxy status** ke **DNS only (awan abu-abu)** hingga verifikasi SSL Vercel berstatus **Valid Configuration**.
