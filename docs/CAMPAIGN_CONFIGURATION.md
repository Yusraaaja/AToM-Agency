# Konfigurasi Kampanye Scarcity & Urgency

Kampanye dikelola sepenuhnya di `src/config/site.ts` pada `siteConfig.campaigns`. Secara default array ini **kosong**, sehingga tidak ada banner kampanye yang tampil. Ini mencegah angka kuota, harga, atau promo fiktif muncul secara tidak sengaja.

## Prinsip

- Satu kampanye aktif pada satu waktu. Sistem memilih kampanye pertama dengan status `active`.
- Kampanye nonaktif (`active: false`) tidak dirender.
- Tanggal mulai dan akhir menggunakan ISO 8601 dengan zona waktu, misalnya `2026-12-01T00:00:00+07:00`.
- Status dihitung di browser saat runtime, bukan saat build. Kampanye yang berakhir tidak perlu rebuild untuk disembunyikan.
- Jika `endDate` diisi, banner menampilkan countdown yang benar-benar dihitung dari tanggal tersebut.
- Kuota hanya tampil jika `maxSlots` dan `remainingSlots` valid (`remainingSlots <= maxSlots`, keduanya bukan angka acak).
- Harga coret hanya tampil jika `promotionalPrice` **dan** `regularPrice` keduanya diisi serta berbeda.
- Tidak ada sistem reservasi slot otomatis. WhatsApp adalah jalur konfirmasi.

## Field

| Field | Wajib | Keterangan |
| --- | --- | --- |
| `id` | Ya | Identifier unik untuk event tracking |
| `name` | Ya | Judul kampanye |
| `description` | Ya | Penjelasan singkat |
| `type` | Ya | `limited_slots`, `introductory_offer`, `limited_time_offer`, `bonus_campaign` |
| `active` | Ya | `true` untuk menampilkan, `false` untuk menyembunyikan |
| `startDate` | Tidak | Mulai tampil pada tanggal ini |
| `endDate` | Tidak | Berakhir pada tanggal ini; mengaktifkan countdown |
| `maxSlots` | Tidak | Total kuota, hanya tampil bersama `remainingSlots` |
| `remainingSlots` | Tidak | Sisa kuota valid; `0` membuat kampanye berstatus berakhir |
| `promotionalPrice` | Tidak | Harga promo, contoh `Rp450.000` |
| `regularPrice` | Tidak | Harga normal; wajib valid untuk menampilkan coretan |
| `bonusDescription` | Tidak | Bonus kampanye |
| `ctaLabel` | Ya | Teks tombol |
| `whatsappMessage` | Tidak | Jika diisi, CTA membuka WhatsApp dengan pesan ini |
| `showWhenExpired` | Tidak | `true` = tampilkan label "berakhir"; default disembunyikan |
| `endedLabel` | Tidak | Teks status setelah berakhir |

## Contoh Menonaktifkan (Default)

```ts
campaigns: [] as CampaignConfig[],
```

Atau:

```ts
campaigns: [
  {
    id: "dummy",
    name: "Contoh",
    description: "Tidak ditampilkan.",
    type: "limited_slots",
    active: false,
    ctaLabel: "Konsultasi",
  },
] as CampaignConfig[],
```

## Contoh Kampanye Aktif (Data Harus Asli)

```ts
campaigns: [
  {
    id: "peluncuran-2026",
    name: "Harga Perkenalan Proyek Pertama",
    description: "Berlaku untuk klien baru setelah persetujuan internal AToM.",
    type: "introductory_offer",
    active: true,
    startDate: "2026-12-01T00:00:00+07:00",
    endDate: "2026-12-31T23:59:59+07:00",
    promotionalPrice: "Rp450.000",
    regularPrice: "Rp500.000",
    bonusDescription: "Bonus evaluasi kebutuhan proyek.",
    ctaLabel: "Ambil Penawaran",
    whatsappMessage: "Halo AToM, saya tertarik dengan penawaran peluncuran.",
    showWhenExpired: true,
    endedLabel: "Periode penawaran telah berakhir.",
  },
] as CampaignConfig[],
```

## Alur Perubahan

1. Pastikan data kapasitas dan periode benar-benar disetujui pemilik AToM.
2. Isi satu objek kampanye di `siteConfig.campaigns`.
3. Jalankan `npm run typecheck && npm run build`.
4. Periksa banner di browser pada desktop dan mobile.
5. Setelah kampanye selesai, ubah `active: false` atau biarkan `endDate` menghentikan tampilan.

## Event Tracking

Jika `window.dataLayer` tersedia (GTM), banner mengirim `campaign_cta_click` dengan `context: id` kampanye. Jika tidak ada, tidak ada event yang dikirim.
