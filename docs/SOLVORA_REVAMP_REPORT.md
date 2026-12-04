# SOLVORA — Website Revamp Report

Tanggal: 3 Desember 2026

## 1. Audit Website Existing

- **Stack:** Next.js 15.5.29 (App Router), React 19.1.10, TypeScript 5.9.3, Tailwind CSS 4.3.5, ESLint 9.
- **Deployment:** Vercel. Konfigurasi `next.config.ts` tidak diubah. Tidak ada file konfigurasi Vercel yang ditambah, dihapus, atau dimodifikasi.
- **Struktur awal:** satu halaman (`src/app/page.tsx`) dengan 15 section bertema AToM; navigasi berupa anchor hash (`#beranda`, `#layanan`, `#paket`, dst).
- **Integrasi form:** tidak ada backend. Form lama merangkum isian menjadi pesan `wa.me` dan membuka jendela baru — perilaku ini dipertahankan dan diperbaiki.
- **Kontak:** nomor WhatsApp, email, Instagram, dan domain semuanya kosong/disengaja dibiarkan belum dikonfigurasi. Tidak ada nomor atau email rekaan yang ditambahkan.
- **Aset:** hanya logo AToM di `public/brand/`. Tidak ada screenshot klien di repository.
- **Artefak nyata di luar repo:** workbook `MF_Apparel_Sistem_Kontrol_PO_FINAL_TERKUNCI.xlsx` (8 sheet: INPUT PO, DETAIL ORDER, PEMBAYARAN, ANALISA MODAL, CONTROL PO, DASHBOARD, MASTER HARGA, PETUNJUK) serta repo `AToM PRiSMA` dan `AToM SiNERGi` yang dapat diverifikasi teknologinya.
- **Catatan penting:** repository sudah memiliki perubahan belum ter-commit (campaign, affiliate, referral, partnership, CRO). Semua perubahan tersebut dipertahankan — tidak ada file user yang dihapus.

## 2. Perubahan Brand Positioning

- Brand `AToM` → `SOLVORA` pada seluruh konten yang tampil, dengan kategori **Digital Business Solutions**.
- Tagline utama: **"Bisnis Lebih Teratur. Bertumbuh Lebih Mudah."**
- Essence: **Simplifying Business Through Technology.**
- Positioning dan filosofi ditaruh di halaman About dan config: pahami masalah dulu, baru tentukan teknologi.
- Pendekatan ditampilkan secara eksplisit: spreadsheet → dashboard → automation → digital presence → custom system.
- Narasi diubah dari "penyedia jasa website/aplikasi" menjadi **partner solusi digital**.
- Tidak ada klaim "nomor satu", "terbaik", "dipercaya ratusan bisnis", atau angka efisiensi.

## 3. Halaman yang Diperbarui / Dibuat

| Halaman | Status |
|---|---|
| `/` | Ditulis ulang: Hero → Business Problem → Solutions → How We Work → Portfolio → CTA → Why SOLVORA → Insights → Contact |
| `/solutions` | Baru — empat kategori solusi + proses kerja |
| `/portfolio` | Baru — tiga studi kasus nyata |
| `/portfolio/[slug]` | Baru — 3 halaman detail statis (MF SPORT APPAREL, AToM PRiSMA, AToM SiNERGi) |
| `/about` | Baru — positioning, filosofi, contoh pendekatan, audiens, nilai, proses |
| `/insights` | Baru — kategori, topik, dan empty state yang tidak berpura-pura menjadi artikel |
| `/contact` | Baru — form konsultasi 8 field |
| `not-found.tsx` | Baru — halaman 404 yang konsisten |
| `sitemap.xml`, `robots.txt` | Sitemap diperluas untuk semua rute + detail portfolio |

## 4. Komponen Dibuat / Dimodifikasi

- **Baru:** `CTABand`, `PageHero`, `SolvoraVisual`, `InsightsSection`.
- **Ditulis ulang:** `Hero`, `ProblemSolution`, `Services`, `WorkProcess`, `WhyUs`, `Portfolio`, `PortfolioVisual`, `Contact`, `Navbar`, `Footer`, `Brand`, `Section`.
- **Dipertahankan:** `WhatsAppLink`, `TrackedLink`, `Reveal`, `AbstractShapes`, `EditorialTitle`, `icons`, `BackToTop`, `analytics`, `whatsapp`.
- **Kompatibilitas:** konten AToM lama dipindah ke `src/config/legacy.ts` sehingga komponen campaign/affiliate/referral/partnership/package yang belum dirender ulang tetap terkompilasi. File komponen lama tidak dihapus.
- `src/config/site.ts` sekarang menjadi sumber tunggal konten SOLVORA; komponen hanya membaca dari sini.

## 5. Perbaikan Desain

- Palette baru: Near Black `#101412`, Soft White `#F5F5F0`, Acid Lime `#A3E635`, Cool Gray `#8B9290`, Deep Green `#303B35`.
- Tipografi disatukan ke **Manrope** (tiga variabel font dipertahankan untuk kompatibilitas komponen lama).
- Bagian bergantian gelap/terang untuk ritme visual premium; whitespace lebih lapang; kartu dengan border halus dan hover terukur.
- Hero menampilkan ilustrasi ekosistem solusi berbasis CSS yang diberi label eksplisit "bukan hasil implementasi klien".
- Animasi reveal tetap halus dan otomatis dimatikan saat `prefers-reduced-motion`.
- Responsive untuk desktop, tablet, dan mobile; menu mobile diuji fungsional.

## 6. Perbaikan Conversion

- CTA konsultatif ditempatkan di hero, setelah problem section, setelah solutions, setelah portfolio, di footer, dan di setiap akhir halaman.
- Bahasa CTA: "Konsultasikan Bisnis Anda", "Temukan Solusi yang Tepat", "Diskusikan Kebutuhan Bisnis Anda" — bukan hard selling.
- Form konsultasi: Nama, Nama bisnis, WhatsApp, Email (opsional), Kategori bisnis, Permasalahan, Solusi (opsional), Anggaran (opsional) dengan pilihan tidak mengintimidasi.
- Validasi, honeypot, pesan error, dan fallback link WhatsApp diuji berhasil.
- Tombol WhatsApp memakai `wa.me/?text=` dengan pesan terisi otomatis. Karena nomor belum dikonfigurasi, tombol membuka pilih kontak — tidak ada nomor rekaan.

## 7. Perbaikan SEO

- Title template, meta description, canonical per halaman, Open Graph, Twitter card, dan JSON-LD `Organization`.
- OG image dinamis via `next/og` (tanpa aset eksternal).
- Sitemap mencakup 6 rute + 3 studi kasus; robots.txt dipertahankan.
- Semantic HTML: `header/nav/main/footer`, satu `h1` per halaman, hierarchy `h2`/`h3`, `dl` untuk studi kasus, `aria-current` pada nav aktif, skip-link, label form, dan `aria-expanded`/`aria-controls`.
- Target keyword dimasukkan secara alami di metadata dan konten (tanpa keyword stuffing).
- Semua halaman dan aset statis di-prerender; First Load JS shared 103 kB.

## 8. Perubahan Teknis

- Framework, dependencies, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, dan domain tidak diubah. Tidak ada dependency baru.
- Routing berpindah dari anchor hash ke App Router agar tiap halaman dapat diindeks dan memiliki metadata sendiri.
- Logo SOLVORA baru: `solvora-logo.svg`, `solvora-logo-light.svg`, `solvora-icon.svg`, `src/app/icon.svg`. File lama tetap ada.
- Tidak ada credentials yang ditambahkan ke repository.

## 9. Hasil Build & Test

- `npx tsc --noEmit`: **lolos** (setelah perbaikan tipe state select).
- `npm run lint`: **lolos**, tanpa error/warning.
- `npm run build`: **lolos** — 16 halaman statis/SSG ter-generate.
- Browser check di `http://localhost:3100`:
  - Tujuh rute + halaman 404: **tidak ada console error** (kecuali 404 yang memang diharapkan).
  - Semua tautan internal mengarah ke rute yang ada; tidak ada tautan portfolio kosong.
  - Form terkirim → pesan WhatsApp ter-rangkum benar, fallback muncul, tidak ada klaim "pesan terkirim ke server".
  - Menu mobile membuka 6 item navigasi + CTA.
  - Teks "AToM" yang tersisa hanya nama proyek nyata (AToM PRiSMA, AToM SiNERGi).

## 10. Keterbatasan yang Tersisa

1. **Nomor WhatsApp, email, Instagram, dan domain final masih kosong.** Isi di `src/config/site.ts` bagian `brand`/`contact` sebelum produksi. Tanpa nomor, tombol membuka pilih kontak WhatsApp.
2. `NEXT_PUBLIC_SITE_URL` belum diset di environment lokal sehingga canonical/OG saat preview menunjukkan `localhost:3000`. Set environment variable ini di Vercel ke domain produksi (nilai tidak diubah di repo).
3. Belum ada screenshot asli proyek di repo; portfolio memakai ilustrasi placeholder berlabel. Jangan mengganti dengan mockup yang meniru hasil klien.
4. Status MF SPORT APPAREL ditandai **Prototype** dan perlu dikonfirmasi jika sudah dipakai produksi. AToM PRiSMA ditandai **Internal Use**, AToM SiNERGi **In Development**.
5. Artikel Insights sengaja kosong (empty state). Struktur `insights.articles` siap diisi saat konten nyata tersedia.
6. Komponen dan config campaign/affiliate/referral/partnership/package lama tetap ada di source (kompatibilitas), tetapi tidak ditampilkan di navigasi baru. Perlu keputusan bisnis apakah akan dihidupkan kembali dengan brand SOLVORA.
7. `package.json` masih bernama `atom-official-website`; tidak diubah karena menyangkut identitas package/lockfile. Bisa diganti terpisah jika diinginkan.
8. Pengukuran Core Web Vitals/Lighthouse tidak dijalankan karena tab browser tidak terlihat di desktop; disarankan menjalankan audit tersebut setelah deploy preview.

## 11. Cara Preview Sebelum Deploy Production

```bash
cd "C:\Users\ThinkPad\OneDrive\Documents\Project\AToM Agency"
npm run dev
# buka http://localhost:3000
```

Atau jalankan build produksi lokal:

```bash
npm run build
npm run start -- -p 3100
# buka http://localhost:3100
```

Sebelum approve deploy production:

1. Isi `contact.whatsappNumber` (format `62...` tanpa `+`), email/instagram bila tersedia, dan `NEXT_PUBLIC_SITE_URL` di Vercel.
2. Cek ulang status portfolio + unggah screenshot asli bila tersedia.
3. Jalankan `npm run lint`, `npx tsc --noEmit`, `npm run build`.
4. Uji semua CTA, form WhatsApp, menu mobile, dan halaman detail portfolio di preview.
5. **Deploy production hanya setelah persetujuan eksplisit** — perubahan ini belum di-deploy.
