# Strategi Konversi Website AToM

Dokumen ini menjelaskan bagaimana struktur website digunakan sebagai sales asset, bukan sekadar company profile. Semua teks dan penawaran berada di `src/config/site.ts`.

## Alur Konversi

| Tahap | Section | Tujuan |
| --- | --- | --- |
| Attention | Hero | Menyebutkan apa yang dikerjakan, siapa yang dibantu, dan manfaatnya dalam satu layar |
| Interest | Problem-Solution | Menghubungkan masalah nyata dengan layanan yang relevan |
| Interest | Services | Menjelaskan masalah, solusi, manfaat, dan kecocokan tiap layanan |
| Desire | Service Packages | Membantu memilih jalur Starter, Business, atau Custom tanpa harga rekaan |
| Desire | Portfolio | Menunjukkan bukti berupa proyek nyata beserta kebutuhan dan solusinya |
| Desire | Why Choose AToM | Menurunkan keraguan lewat cara kerja yang dapat dipertanggungjawabkan |
| Action | FAQ & Contact | Menjawab keberatan dan mengubah minat menjadi percakapan WhatsApp |

Copy mengikuti prinsip problem-solution, PAS, benefit-oriented, dan 4C. Tidak ada klaim kuantitatif, testimoni, atau angka keberhasilan yang tidak terverifikasi.

## CTA dan Tujuannya

| CTA | Tujuan |
| --- | --- |
| Konsultasikan Proyek (hero) | WhatsApp, pesan konsultasi umum |
| Jelajahi Layanan | Anchor `#layanan` |
| Diskusikan Kebutuhan Anda (layanan) | WhatsApp dengan konteks layanan |
| Paket Starter / Business / Custom | WhatsApp dengan konteks paket |
| Lihat Studi Kasus | Membuka detail proyek di dalam kartu (bukan halaman kosong) |
| Diskusikan Solusi Serupa | WhatsApp dengan konteks proyek |
| Gabung Program Affiliate | WhatsApp dengan konteks affiliate |
| Tanyakan Program Referral | WhatsApp dengan konteks referral |
| Jadilah Partner AToM | WhatsApp dengan konteks partnership |
| Mulai Konsultasi (final CTA) | WhatsApp dengan pesan konsultasi |
| Hubungi Kami | Anchor ke form `#kontak-form` |

## Lead Qualification

Form konsultasi mengumpulkan: nama, bisnis/organisasi (opsional), WhatsApp, email (opsional), jenis layanan, anggaran (opsional), target waktu (opsional), dan kebutuhan. Karena belum ada backend, form tidak mengaku mengirim data ke server; pesan disiapkan di WhatsApp. Ada honeypot sederhana dan validasi sisi klien.

## Event Tracking

`src/lib/analytics.ts` hanya mendorong event ke `window.dataLayer` jika sudah tersedia. Tidak ada script analytics tambahan dan tidak ada data pribadi yang dikirim otomatis.

Event yang tersedia:

- `primary_cta_click`
- `secondary_cta_click`
- `whatsapp_click`
- `service_detail_interaction`
- `pricing_plan_select`
- `portfolio_interaction`
- `campaign_cta_click`
- `partnership_inquiry`
- `referral_inquiry`
- `consultation_form_submit`

## Yang Sengaja Tidak Ditambahkan

- Testimoni palsu, logo klien, dan angka performa fiktif.
- Harga tetap untuk Business dan Custom Solution.
- Dashboard affiliate/referral atau komisi otomatis.
- Backend/form handler baru.
- Countdown atau kuota tanpa data valid.
