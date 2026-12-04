# Progress Website AToM

## Status Saat Ini

Website berjalan dengan Next.js App Router, TypeScript, dan Tailwind CSS. Identitas charcoal/lime dan font Manrope, Space Grotesk, Playfair Display Italic tidak diubah.

## Yang Dikerjakan pada Upgrade Konversi

- Hero diperbarui dengan copy benefit-oriented, tagline resmi, CTA "Konsultasikan Proyek" dan "Jelajahi Layanan".
- Section Problem-Solution, Service Packages, Why Choose AToM, Referral, dan Partnership ditambahkan.
- Services diperluas dengan masalah, solusi, manfaat, kecocokan, dan CTA kontekstual.
- Portfolio mendapat detail studi kasus yang dapat dibuka serta CTA "Diskusikan Solusi Serupa".
- Proses kerja diperbarui menjadi enam tahap Discovery hingga Penyerahan & Dukungan.
- FAQ diperluas menjadi 12 pertanyaan termasuk biaya, teknologi, desain, domain/hosting, perubahan pasca-proyek, dan cara memulai.
- Form konsultasi diperluas dengan field kualifikasi lead, validasi, honeypot, umpan balik, dan penanganan error.
- Sistem kampanye statis ditambahkan dengan status aktif/nonaktif/berakhir, kuota valid, tanggal, promo, bonus, dan countdown.
- Event tracking opsional berbasis `dataLayer` ditambahkan tanpa dependency baru.

## Komponen Baru Utama

`WhatsAppLink`, `TrackedLink`, `CampaignBanner`, `ProblemSolution`, `ServicePackages`, `WhyUs`, `Referral`, `Partnership`.

## Konfigurasi yang Masih Dibutuhkan

- Nomor WhatsApp, email, Instagram, dan domain final.
- Logo final yang disetujui (saat ini SVG rekonstruksi dari brief).
- Status final dan screenshot portfolio.
- Teknologi yang benar-benar digunakan tiap proyek.
- Harga final untuk paket Business (jika akan dipublikasikan).
- Data kapasitas dan periode kampanye yang valid sebelum mengaktifkan banner.
- Persetujuan bentuk kerja sama partnership dan ketentuan referral lanjutan.

## Audit Business Readiness (Tahap Lanjutan)

- Dibuat `BUSINESS_READINESS_CHECKLIST.md` dengan empat kategori: siap digunakan, konfigurasi pemilik, data bisnis, pengembangan lanjutan.
- Audit ulang jalur lead: 18 CTA WhatsApp, form 9 field, validasi, pesan sukses/error, dan isi pesan WhatsApp terverifikasi.
- Audit kampanye: tidak ada mutasi kuota saat CTA diklik; countdown dihitung dari `endDate`; promo tidak tampil sebelum `startDate`; kampanye berakhir disembunyikan atau menampilkan label sesuai `showWhenExpired`; default tetap kosong.
- Copy review: judul portfolio diubah menjadi "Rancangan Proyek dan Solusi Digital." agar tidak menyiratkan semua proyek selesai. Catatan partnership diperbaiki dari "Work flow" menjadi "Alur kerja".
- Tidak ada fitur besar baru yang ditambahkan pada tahap ini.

## Catatan

Semua perubahan tetap berada pada arsitektur yang ada. Tidak ada backend, database, atau dependency tambahan yang diperkenalkan.
