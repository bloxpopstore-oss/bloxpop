# Brand Handoff — BLOXPOP (`V1.0`)

Dokumen ini merangkum implementasi identitas visual, arsitektur UI, aturan copywriting, serta checklist peluncuran untuk **BLOXPOP** berdasarkan panduan resmi [BLOXPOP_Brand_Handoff_V1.0.pdf](file:///d:/project%20web/bloxpop/BLOXPOP_Brand_Handoff_V1.0.pdf) (03 Desember 2026).

---

## 1. Ringkasan Brand (Brand Identity Overview)

- **Nama Brand:** BLOXPOP / Bloxpop
- **Tagline (Proposed V1.0):** `TOP UP. POP OFF!`
- **Posisi Produk:** Brand top up game **Roblox-first** yang ceria, ekspresif, ramah, sedikit jahil, dan meme-friendly. Kategori game yang tersedia: **Roblox (Fokus Utama)**, **Mobile Legends: Bang Bang**, **Free Fire**, **PUBG Mobile**, dan **FC Mobile**.
- **Arah Estetika:** *Game-like, Blocky, Pop Art* — kanvas hangat **Cream White (`#FFF8EF`)** dengan jangkar **Primary Yellow (`#FFCC00`)**, outline **Near Black (`#161616`)**, aksen **Primary Red (`#FF3030`)**, **Primary Blue (`#164BCB`)**, dan permukaan gelap **Charcoal (`#292932`)**.
- **Larangan Estetika:** Tidak menggunakan nuansa dark neon esports atau render humanoid realistis.

---

## 2. Logo Resmi, Maskot & Aset di Repository

Seluruh aset diekstrak langsung dari artwork asli di `BLOXPOP_Brand_Handoff_V1.0.pdf`:

- **Logo & Maskot (`public/brand/`):**
  - `public/brand/bloxpop-wordmark.png` — Primary Wordmark (`BLOX` putih, `POP` kuning, outline hitam tebal, red star/comic burst di belakang `BLOX`, transparan 960×325).
  - `public/brand/bloxpop-mascot.png` — Hero 2D Mascot low-poly/blocky di atas latar Cream hangat `#FCEBD5` (900×900).
  - `public/brand/bloxpop-avatar.png` — Social Avatar 1:1 (kepala maskot + wordmark di atas latar kuning, 512×512).
- **Favicon & Web App Manifest:**
  - `public/favicon.ico`, `public/favicon-16x16.png`, `public/favicon-32x32.png`
  - `public/apple-touch-icon.png` (`180x180`)
  - `public/android-chrome-192x192.png`, `public/android-chrome-512x512.png`
  - `public/site.webmanifest` (`name: "BLOXPOP"`, `theme_color: "#FFCC00"`, `background_color: "#FFF8EF"`)
  - `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`
- **Komponen React:** `src/components/ui/BloxpopLogo.tsx` (`variant="wordmark" | "avatar"`).

### Aturan Pemakaian Logo
1. Gunakan artwork asli (`bloxpop-wordmark.png`, `bloxpop-avatar.png`, `bloxpop-mascot.png`).
2. Dilarang meregangkan (*stretch*), menambah efek 3D, memotong red burst di belakang `BLOX`, mengubah warna, mengganti huruf, atau mengetik ulang wordmark menggunakan font Lato.
3. Jaga *clear space* di sekeliling logo dan tempatkan hanya pada latar yang terbaca jelas (misalnya Charcoal `#292932`).

---

## 3. Palet Warna & Aturan Kontras (`src/app/globals.css`)

| Token / CSS Variable | HEX | Peran | Penggunaan |
| :--- | :--- | :--- | :--- |
| **Primary Yellow** (`--color-bp-yellow`, `--primary`) | `#FFCC00` | Hero, CTA, Playful Bg | Tombol CTA utama, badge aktif, highlight kartu Roblox, aksen ikon. |
| **Primary Red** (`--color-bp-red`, `--destructive`) | `#FF3030` | Burst, Aksen, Checker | Progress bar, strip checker `.bp-checker`, badge `ROBLOX-FIRST`, error alert. |
| **Primary Blue** (`--color-bp-blue`, `--ring`) | `#164BCB` | Secondary Accent & Ring | Eyebrow section, link interaksi, ikon penyeimbang, fokus ring input. |
| **Charcoal** (`--color-bp-charcoal`) | `#292932` | Header & Footer Surface | Latar `Navbar`, `Footer`, `AdminHeader`, dan latar kartu katalog game. |
| **Cream White** (`--color-bp-cream`, `--background`) | `#FFF8EF` | Page Background | Kanvas utama seluruh halaman publik dan admin. |
| **Skin / Peach** (`--color-bp-peach`) | `#FFD09A` | Mascot Skin | Warna kulit karakter maskot BLOXPOP. |
| **Hair Brown** (`--color-bp-brown`) | `#66331F` | Hair Accent | Warna rambut faceted maskot BLOXPOP. |
| **Near Black** (`--color-bp-black`, `--foreground`) | `#161616` | Outline & Text | Teks utama, teks di atas `#FFCC00`, border kartu blocky, bayangan tegas. |

### Aturan Kontras Wajib
- Dominan gunakan **Cream White (`#FFF8EF`) + Primary Yellow (`#FFCC00`)** dengan teks **Near Black (`#161616`)**.
- **Larangan Keras:** Hindari teks putih kecil di atas latar kuning `#FFCC00`. Selalu gunakan Near Black (`#161616`) di atas kuning.

---

## 4. Tipografi (`src/app/layout.tsx` & `src/app/globals.css`)

- **Display / Headline & Body (`--font-heading`, `--font-body`):** **Lato** (`400`, `700`, `900`) dengan fallback `Arial, sans-serif`.
  - **Headline:** Lato Black (`900`) — besar, singkat, tegas (`.bp-heading`). Hindari memberi outline pada seluruh teks umum.
  - **Body & UI:** Lato Regular (`400`) untuk informasi umum; Lato Bold (`700`) untuk label, CTA, dan harga.

---

## 5. Aturan Copywriting & Akurasi

- Bahasa Indonesia yang natural (istilah gaming dan tagline Inggris diperbolehkan), singkat, ringan, tidak memaksa, dan tidak berlebihan emoji.
- **Akurasi Wajib:**
  - Jangan pernah mengarang nominal harga, bonus, kecepatan proses, jumlah transaksi/testimoni fiktif, atau status order.
  - `DEFAULT_TESTIMONIALS` dikosongkan (`[]`) hingga admin menambahkan ulasan asli di `/admin/settings`.
  - **Disclaimer Non-Afiliasi:** Selalu nyatakan bahwa BLOXPOP adalah layanan top up independen dan bukan afiliasi resmi Roblox Corporation maupun penerbit game terkait.

---

## 6. Checklist Konfirmasi Owner (Sebelum Launch)

1. Konfirmasi final penggunaan font **Lato** dan palet V1.0 bersama owner.
2. Konfirmasi domain resmi, username media sosial (Instagram/TikTok), nomor WhatsApp admin, serta bot Telegram di `.env` / Admin Settings.
3. Konfirmasi daftar produk, nominal, dan harga aktual per game di `/admin/settings`.
4. Konfirmasi ketersediaan nama & merek BLOXPOP sebelum publikasi luas.
5. Pertahankan disclaimer non-afiliasi resmi Roblox di footer dan materi promo.
