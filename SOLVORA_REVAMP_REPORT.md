# SOLVORA — Master Revamp Report

Tanggal: 3 Desember 2026  
Status: **implementasi selesai, build & QA lolos, belum di-deploy ke production.**

---

## 1. Ringkasan Perubahan

Revamp dilakukan pada project existing (bukan project baru). Stack, dependency, konfigurasi Vercel, dan domain tidak diubah. Perubahan utama:

- **Identitas visual** diselaraskan dengan brand board SOLVORA resmi, termasuk penggunaan logo asli (bukan logo buatan sendiri).
- **Hero** diganti ke headline baru: *"Teknologi yang Bekerja untuk Kebutuhan Bisnis Anda."* dengan italic editorial pada frasa **Bekerja untuk**. Tagline "Bisnis Lebih Teratur. Bertumbuh Lebih Mudah." tetap dipakai sebagai brand tagline.
- **Copywriting** seluruh section ditulis ulang sesuai master prompt (problem-first, tanpa klaim berlebihan).
- **Struktur** diperluas dengan Pricing, Business Needs Diagnosis, Partnership, FAQ, dan editorial Insights.
- **Typography** memakai Manrope untuk UI + Playfair Display italic sebagai aksen headline.
- **Navigasi** 6 menu + CTA "Konsultasi Sekarang".

Perubahan material dibatasi pada konten/UI; tidak ada backend, database, atau dependency eksternal baru.

## 2. Struktur Website Final

| Route | Isi |
|---|---|
| `/` | Hero → Solutions → Portfolio → Pricing → Business Needs → Partnership → Working Process → Insights → FAQ → Contact/Final CTA |
| `/solutions` | 4 kategori solusi + workflow + CTA |
| `/portfolio` | 3 studi kasus; kartu visual dan judul dapat diklik |
| `/portfolio/[slug]` | Detail: Problem → Approach → Solution → Implementation, fitur, teknologi, status |
| `/about` | Positioning, prinsip, contoh pendekatan, audiens |
| `/insights` | Kategori + topik + empty state (tanpa artikel/tanggal fiktif) |
| `/contact` | Form konsultasi + WhatsApp, prefill `?need=...` |
| `not-found`, `sitemap.xml`, `robots.txt`, `opengraph-image` | SEO & fallback |

## 3. Design System

| Token | Nilai |
|---|---|
| Near Black | `#101412` |
| Soft White | `#F5F5F0` |
| Acid Lime | `#A3E635` |
| Cool Gray | `#8B9290` |
| Deep Green | `#303B35` |

- **Font UI:** Manrope (body, nav, button, label). **Aksen editorial:** Playfair Display italic.
- Dark mode sebagai tampilan utama; section Pricing, Process, dan Partnership memakai Soft White untuk ritme kontras.
- Radius konsisten (`rounded-xl`/`2xl`), border halus, hover state terukur, aksen lime strategis.
- Animasi reveal ringan dengan dukungan `prefers-reduced-motion`.
- Layout bervariasi: split hero, featured service card, featured portfolio card, editorial insights list, timeline horizontal/vertikal, accordion.

## 4. Komponen Baru & Diperbarui

**Baru:** `PricingSection`, `BusinessNeedsSection`, `PartnershipSection`, `FaqSection`, `PageHero`, `CTABand`, `SolvoraVisual`, `InsightsSection`.

**Diperbarui:** `Hero`, `Services`, `Portfolio`, `WorkProcess`, `Contact`, `Navbar`, `Footer`, `Brand`, `Section`, `PortfolioVisual`, `icons`, `fonts`, `globals.css`, `layout.tsx`, `page.tsx`, `sitemap.ts`.

**Dipertahankan:** `WhatsAppLink`, `TrackedLink`, `Reveal`, `AbstractShapes`, `EditorialTitle`, `analytics`, `whatsapp`, seluruh komponen campaign/affiliate lama (kompatibilitas, tidak dirender di nav baru).

## 5. Integrasi Logo & Aset Brand

- Aset resmi ditemukan di project: `docs/logo-solvora.png` dan `docs/SOLVORA Neon Tech Brand Board.png` (padanan dari file referensi yang disebut di brief).
- Logo diekstraksi dari brand board dengan cropping Preserving proporsi:
  - `public/brand/solvora-logo.png` — lockup horizontal (S + wordmark) untuk navbar.
  - `public/brand/solvora-logo-full.png` — lockup + tagline untuk footer.
  - `public/brand/solvora-logo-light.png` — versi background terang.
  - `public/brand/solvora-icon.png` / `solvora-icon-light.png` — icon-only.
  - `src/app/icon.png` — favicon resmi.
- Logo SVG hasil rekonstruksi pada iterasi sebelumnya **dihapus** agar tidak ada identitas palsu yang dipakai.
- **Live demo:** MF SPORT APPAREL memakai Google Apps Script resmi dari pemilik (`script.google.com/.../exec`) dengan tombol "Lihat Project" + badge "Live demo" di kartu dan halaman detail. Proyek lain sengaja tidak diberi tautan demo karena belum di-deploy.
- **4 Des 2026:** seluruh file di `public/brand/` diganti dengan versi baru ber-latar transparan (alpha 0–255). Navbar memakai `solvora-logo.png`, footer `solvora-logo-full.png`, ikon hero `solvora-icon.png`, favicon `src/app/icon.png` (identik dengan `solvora-icon.png`). Rasio `solvora-logo-light.png` (630×215) dicatat terpisah di `Brand.tsx` agar tidak distortion saat dipakai di section terang.
- Tidak ada mockup Instagram dengan followers/post/verification fiktif.

## 6. Fitur yang Sudah Berfungsi

- Navigasi 6 item + CTA, sticky, active state, mobile menu (diuji membuka 6 link + CTA).
- Hero dengan serif italic, dua CTA, mockup dashboard (order, inventory, reporting, activity) berlabel jelas sebagai mockup.
- 4 service card dengan variasi layout + CTA "Pelajari Solusi".
- 3 portfolio card dengan status jujur, ringkasan case study yang bisa dibuka, kartu/detail dapat diklik, 3 halaman detail statis.
- Pricing starter "Mulai dari Rp500.000" + catatan ruang lingkup tanpa janji domain/hosting/maintenance.
- Business Needs 6 opsi; link `?need=...` mengisi otomatis field "Jenis kebutuhan" di form (diuji).
- Partnership 2 tipe **tanpa angka komisi/reward**.
- Workflow 6 tahap, timeline horizontal di desktop / vertikal di mobile.
- FAQ accordion 8 pertanyaan, keyboard-friendly (diuji toggle `aria-expanded`).
- Form 5 field dengan validasi email/WhatsApp, honeypot, feedback error, dan fallback link WhatsApp (diuji — pesan ter-rangkum benar, tidak ada klaim terkirim ke server).
- WhatsApp CTA memakai `wa.me/?text=`; nomor belum dikonfigurasi sehingga membuka pilih kontak.
- SEO metadata per halaman, canonical, OG, JSON-LD, sitemap, robots.

## 7. Hasil Build & Testing

- `tsc --noEmit`: **lolos**.
- `npm run lint`: **lolos**, tanpa error/warning.
- `npm run build`: **lolos**, 16 halaman statis/SSG ter-generate. Shared First Load JS 103 kB; home 130 kB.
- QA browser di `http://localhost:3100`:
  - 7 rute + 404: **tanpa console error** (404 expected).
  - Logo resmi termuat (`naturalWidth > 0`) di setiap halaman.
  - Tidak ada tautan tanpa `href`.
  - Test interaksi: FAQ, mobile menu, prefill form, submit form — semuanya berhasil.
- Catatan: saat salah satu build, `next/font` melakukan retry karena `fonts.gstatic.com` sempat tidak terjangkau; build tetap berhasil. Font diunduh saat build, tidak ada layout shift saat runtime.

## 8. Hal yang Masih Belum Selesai

1. **Nomor WhatsApp terbaru `6289679480637`** (dari `089679480637`) dipakai di `src/config/site.ts` dan fallback `src/lib/whatsapp.ts`. **Instagram `@solvoraidc`** sudah ditampilkan di Contact & Footer. Email dan domain masih kosong; isi bila tersedia dan set `NEXT_PUBLIC_SITE_URL` di Vercel sebelum produksi.
2. Belum ada screenshot asli proyek; portfolio memakai ilustrasi mockup representatif berlabel.
3. Status MF SPORT APPAREL = Prototype; AToM PRiSMA = Internal Use; AToM SiNERGi = In Development — perlu konfirmasi pemilik sebelum diubah.
4. Insights sengaja empty state; belum ada artikel nyata.
5. Komponen campaign/affiliate lama masih ada di source untuk kompatibilitas, tidak ditampilkan di nav; perlu keputusan apakah akan dihidupkan dengan brand SOLVORA.
6. Audit Lighthouse/Core Web Vitals belum dijalankan (tab desktop tidak tersedia untuk screenshot/audit penuh).
7. `package.json` masih bernama `atom-official-website` (tidak diubah agar lockfile/config produksi tetap stabil).

## 9. File Penting yang Berubah

- `src/config/site.ts` — sumber tunggal konten SOLVORA; `src/config/legacy.ts` — kompatibilitas konten lama.
- `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/icon.png`, `src/app/opengraph-image.tsx`.
- Rute baru: `src/app/{solutions,portfolio,portfolio/[slug],about,insights,contact}/page.tsx`, `not-found.tsx`.
- `src/components/` — Hero, Services, Portfolio, PricingSection, BusinessNeedsSection, PartnershipSection, WorkProcess, FaqSection, InsightsSection, Contact, Navbar, Footer, Brand, CTABand, SolvoraVisual, PortfolioVisual, Section, icons.
- `src/fonts.ts`, `src/app/globals.css`.
- `public/brand/solvora-*.png` — aset logo resmi.

## 10. Cara Menjalankan & Deployment

```bash
cd "C:\Users\ThinkPad\OneDrive\Documents\Project\AToM Agency"
npm run dev                      # http://localhost:3000
# atau
npm run build
npm run start -- -p 3100         # http://localhost:3100
```

Preview saat ini berjalan di **http://localhost:3100** (jaringan: `http://192.168.100.10:3100`).

Deployment: Vercel tetap seperti semula. **Jangan deploy production sebelum:** (1) mengisi email/Instagram/domain & `NEXT_PUBLIC_SITE_URL`, (2) konfirmasi status/screenshot portfolio, (3) menjalankan lint/typecheck/build, dan (4) mendapat persetujuan eksplisit. Nomor WhatsApp terbaru sudah aktif dan Instagram `@solvoraidc` sudah terpasang.
