# Business Readiness Checklist — AToM

Checklist ini memisahkan hal yang sudah bisa dipakai, konfigurasi yang harus diisi pemilik, data bisnis yang belum ada, dan pengembangan lanjutan yang belum menjadi kebutuhan MVP.

## 1. Siap Digunakan

- [x] Website berjalan dengan Next.js App Router, TypeScript, Tailwind CSS dan siap di Vercel.
- [x] Seluruh section utama tersedia: hero, masalah-solusi, layanan, paket, portfolio, penawaran UMKM, custom development, why us, proses, affiliate, referral, partnership, FAQ, kontak.
- [x] Navigasi desktop dan mobile berfungsi, termasuk anchor ke tiap section.
- [x] Semua CTA memiliki tujuan; tidak ada link kosong atau tombol dekoratif.
- [x] CTA WhatsApp memakai pesan kontekstual berbeda dan ter-encode.
- [x] Form konsultasi mengumpulkan data kualifikasi: nama, organisasi, WhatsApp, email, layanan, anggaran, target waktu, kebutuhan.
- [x] Validasi form, honeypot, feedback sukses, dan penanganan error tersedia.
- [x] Campaign default kosong; tidak ada kuota, harga, atau promo fiktif yang tampil.
- [x] Event tracking hanya berjalan jika `window.dataLayer` sudah tersedia.
- [x] Metadata, Open Graph, `robots.txt`, `sitemap.xml`, dan favicon tersedia.
- [x] Responsive di 1440, 1024, 768, 390, dan 360 px tanpa overflow horizontal.
- [x] Lighthouse Accessibility, Best Practices, dan SEO bernilai 100 pada audit terakhir.

## 2. Membutuhkan Konfigurasi Pemilik

| Item | Lokasi | Dampak saat belum diisi |
| --- | --- | --- |
| Nomor WhatsApp resmi | `siteConfig.contact.whatsappNumber` | CTA membuka `https://wa.me/?text=...` (pilih kontak), bukan nomor final |
| Email | `siteConfig.contact.email` | Tidak ditampilkan |
| Instagram | `siteConfig.contact.instagram` | Tidak ditampilkan |
| Domain final | `NEXT_PUBLIC_SITE_URL` | Metadata/canonical memakai `http://localhost:3000` |
| Logo final | `public/brand/`, `src/app/icon.svg` | SVG rekonstruksi dari brief dipakai dan diberi penanda |
| Data kampanye | `siteConfig.campaigns` | Banner tidak tampil sampai ada data dan `active: true` |
| Harga paket Business | `siteConfig.servicePackages` | Menampilkan "Harga dikonsultasikan" |

## 3. Membutuhkan Data Bisnis

- Status final AToM SiNERGi, AToM PRiSMA, SchoolHub, dan Aplikasi Perpustakaan Sekolah.
- Teknologi yang benar-benar digunakan pada tiap proyek.
- Screenshot asli portfolio, jika boleh dipublikasikan.
- Tautan demo valid, jika memang tersedia.
- Detail akhir ruang lingkup Paket Website UMKM dan ketentuan perpanjangan hosting.
- Bentuk kerja sama partnership dan apakah white-label memang disetujui.
- Mekanisme reward referral lanjutan di luar konten affiliate saat ini.
- Kapasitas kuota dan periode promo yang valid sebelum kampanye diaktifkan.

## 4. Membutuhkan Pengembangan Lanjutan

- Backend penerima leads bila AToM ingin menyimpan form di sistem internal. Saat ini form hanya menyiapkan pesan WhatsApp.
- Sistem reservasi slot/booking bila kuota kampanye harus berkurang otomatis. Saat ini kampanye bersifat statis dan dibaca dari konfigurasi.
- Dashboard affiliate/referral dan komisi otomatis bila memang diperlukan.
- Konfigurasi GTM/analytics agar `dataLayer` tersedia; tanpa itu event tidak dikirim.
- Halaman kebijakan privasi bila website mulai mengumpulkan data pribadi di server.

## Catatan Audit

- Tidak ada testimoni, logo klien, metrik keberhasilan, atau angka pengalaman yang ditambahkan.
- Semua status portfolio masih `Perlu dikonfirmasi` dan diberi catatan di halaman.
- Judul portfolio sudah menggunakan "Rancangan Proyek dan Solusi Digital" agar tidak menyiratkan semua proyek selesai.
- Paket Business dan Custom Solution sengaja tanpa harga tetap.
- Domain paket UMKM belum dipastikan termasuk dan dinyatakan demikian di website.
