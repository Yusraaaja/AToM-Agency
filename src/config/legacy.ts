/**
 * SUMBER TUNGGAL KONTEN AToM
 * --------------------------
 * Semua data publik yang mudah berubah (kontak, harga, layanan, portfolio,
 * kampanye, affiliate, FAQ) dikelola di file ini. Komponen hanya membaca dari sini.
 *
 * Nilai dengan tanda "BELUM DIKONFIRMASI" adalah placeholder yang sengaja
 * dibuat kosong/tidak aktif. Isi sebelum produksi. Jangan mengisi dengan asumsi.
 */

export type IconName = "globe" | "app" | "workflow";

export type ProjectStatus =
  | "Prototype"
  | "In Development"
  | "Pilot"
  | "Completed"
  | "Perlu dikonfirmasi";

export type CampaignType =
  | "limited_slots"
  | "introductory_offer"
  | "limited_time_offer"
  | "bonus_campaign";

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  benefit: string;
  fit: string;
  examples: string[];
  icon: IconName;
  consultationMessage: string;
}

export interface PortfolioItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  /** Manfaat fungsional yang dapat dijelaskan tanpa klaim kuantitatif. */
  benefit: string;
  features: string[];
  /** Kosongkan sampai teknologi yang benar-benar digunakan dapat diverifikasi. */
  technologies: string[];
  /** Path gambar di /public. Kosongkan untuk memakai ilustrasi placeholder. */
  image?: string;
  imageAlt?: string;
  status: ProjectStatus;
  /** Kosongkan jika demo belum tersedia. Jangan isi dengan URL palsu. */
  demoUrl?: string;
  visual: "system" | "publication" | "hub" | "library";
  discussionMessage: string;
}

export interface ProblemItem {
  problem: string;
  detail: string;
  serviceId: string;
  serviceLabel: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  audience: string;
  description: string;
  /** null = harga belum ditetapkan; tampilkan CTA konsultasi, bukan angka. */
  price: string | null;
  /** Mengambil harga dari bagian lain di config tanpa duplikasi nilai. */
  priceRef?: "umkmOffer.price";
  priceNote?: string;
  includes: string[];
  limitations: string[];
  ctaLabel: string;
  whatsappMessage?: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface CampaignConfig {
  id: string;
  name: string;
  description: string;
  type: CampaignType;
  active: boolean;
  /** ISO 8601, misalnya "2026-12-01T00:00:00+07:00". */
  startDate?: string;
  endDate?: string;
  maxSlots?: number;
  remainingSlots?: number;
  promotionalPrice?: string;
  regularPrice?: string;
  bonusDescription?: string;
  ctaLabel: string;
  whatsappMessage?: string;
  /** false = kampanye yang telah berakhir disembunyikan. */
  showWhenExpired?: boolean;
  endedLabel?: string;
}

export interface AffiliateTier {
  id: string;
  name: string;
  description: string;
  initialCommission: number;
  increment: number;
  maximumCommission: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

/** Kontak bertipe string agar placeholder kosong tetap bisa diperiksa saat runtime. */
const contactInfo: {
  whatsappNumber: string;
  email: string;
  instagram: string;
  domain: string;
} = {
  /**
   * BELUM DIKONFIRMASI. Isi dengan nomor WhatsApp bisnis dalam format
   * internasional tanpa tanda +, misalnya "6281234567890".
   * Jika kosong, tombol WhatsApp membuka pilih kontak dengan pesan siap kirim.
   */
  whatsappNumber: "",
  /** BELUM DIKONFIRMASI. Kosongkan agar tidak ditampilkan. */
  email: "",
  /** BELUM DIKONFIRMASI. Kosongkan agar tidak ditampilkan. */
  instagram: "",
  /** BELUM DIKONFIRMASI. Isi domain final setelah tersedia. */
  domain: "",
};

export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  brand: {
    name: "AToM",
    fullName: "Arsitektur Teknologi & Otomasi Mandiri",
    tagline: "Teknologi yang bekerja untuk kebutuhan nyata.",
    description:
      "AToM adalah penyedia solusi digital untuk website, aplikasi khusus, dan sistem otomasi bagi bisnis maupun organisasi.",
    /**
     * Aset SVG identitas dibuat ulang dari arah brief (geometris A + orbit).
     * Belum merupakan file logo final yang disetujui — ganti bila tersedia.
     */
    logo: {
      main: "/brand/atom-logo.svg",
      light: "/brand/atom-logo-light.svg",
      icon: "/brand/atom-icon.svg",
      iconLight: "/brand/atom-icon-light.svg",
    },
  },

  contact: contactInfo,

  navigation: [
    { label: "Beranda", href: "#beranda" },
    { label: "Layanan", href: "#layanan" },
    { label: "Paket", href: "#paket" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Partnership", href: "#partnership" },
    { label: "Program Affiliate", href: "#affiliate" },
    { label: "FAQ", href: "#faq" },
  ] satisfies NavItem[],

  hero: {
    headline: "Teknologi yang Bekerja untuk Kebutuhan Nyata.",
    headlineLines: {
      top: "Teknologi yang",
      accent: "BEKERJA UNTUK",
      bottom: "Kebutuhan Nyata.",
    },
    subheadline:
      "Website yang lebih profesional, operasional yang lebih rapi, dan pekerjaan berulang yang lebih sederhana — dirancang sesuai kebutuhan UMKM, bisnis, sekolah, dan organisasi Anda.",
    primaryCta: "Konsultasikan Proyek",
    secondaryCta: "Jelajahi Layanan",
    capabilities: ["Website", "Aplikasi khusus", "Sistem otomasi"],
  },

  problemSolution: {
    eyebrow: "Kondisi Nyata",
    title: "Masalah yang Sering Menghambat Bisnis.",
    titleAccent: "Menghambat",
    description:
      "Sebelum berbicara soal teknologi, kami mulai dari masalah yang Anda hadapi sehari-hari. Pilih yang paling familiar; lalu lihat solusi yang dapat dibangun AToM.",
    items: [
      {
        problem: "Belum punya kehadiran digital yang profesional",
        detail:
          "Bisnis sudah berjalan, tetapi informasi, produk, dan cara menghubungi masih sulit ditemukan calon pelanggan.",
        serviceId: "website",
        serviceLabel: "Website Development",
      },
      {
        problem: "Operasional masih dikerjakan manual",
        detail:
          "Data masuk, pencatatan, dan tindak lanjut masih bergantung pada chat, kertas, atau spreadsheet yang terpisah.",
        serviceId: "automation",
        serviceLabel: "Automation & Systems",
      },
      {
        problem: "Informasi dan data tersebar di banyak tempat",
        detail:
          "Tim membutuhkan satu tempat untuk melihat data yang sama agar tidak saling menunggu atau mengulang pekerjaan.",
        serviceId: "application",
        serviceLabel: "Custom Application",
      },
      {
        problem: "Administrasi penuh pekerjaan berulang",
        detail:
          "Form, laporan, dan ringkasan dikerjakan berulang setiap hari atau setiap minggu tanpa sistem yang membantu.",
        serviceId: "automation",
        serviceLabel: "Automation & Systems",
      },
      {
        problem: "Proses kerja khusus belum terbantu sistem",
        detail:
          "Aplikasi umum tidak mengikuti alur kerja organisasi, sehingga membutuhkan penyesuaian yang tidak bisa dipaksakan.",
        serviceId: "application",
        serviceLabel: "Custom Application",
      },
    ] as ProblemItem[],
  },

  services: {
    title: "Solusi Digital untuk Setiap Kebutuhan.",
    titleAccent: "Setiap",
    description:
      "Setiap layanan dimulai dari masalah yang ingin diselesaikan. Kami jelaskan ruang lingkup dan manfaatnya sebelum teknologi dibahas lebih jauh.",
    items: [
      {
        id: "website",
        number: "01",
        title: "Website Development",
        description:
          "Website profesional yang membuat bisnis atau organisasi lebih mudah ditemukan, dipahami, dan dihubungi.",
        problem:
          "Calon pelanggan kesulitan menemukan informasi produk, lokasi, atau cara menghubungi bisnis Anda.",
        solution:
          "AToM menyusun struktur informasi, tampilan responsif, dan alur kontak yang jelas sesuai kebutuhan Anda.",
        benefit:
          "Informasi bisnis lebih rapi, mudah diakses dari ponsel, dan pengunjung tahu langkah selanjutnya.",
        fit: "Cocok untuk UMKM, restoran, company profile, landing page, dan katalog produk.",
        examples: [
          "Website UMKM dan restoran",
          "Company profile",
          "Landing page",
          "Katalog produk dan layanan",
        ],
        icon: "globe",
        consultationMessage:
          "Halo AToM, saya ingin berkonsultasi tentang pengembangan website untuk bisnis atau organisasi saya.",
      },
      {
        id: "application",
        number: "02",
        title: "Custom Application",
        description:
          "Aplikasi yang mengikuti proses kerja Anda, bukan proses kerja yang dipaksakan mengikuti aplikasi.",
        problem:
          "Data dan alur kerja tersebar, sehingga tim mengulang pencatatan dan sulit memantau status pekerjaan.",
        solution:
          "AToM memetakan alur kerja, lalu merancang sistem dan tampilan yang sesuai dengan kebutuhan operasional.",
        benefit:
          "Data lebih terpusat, pekerjaan lebih mudah dipantau, dan proses administrasi lebih terarah.",
        fit: "Cocok untuk sistem informasi sekolah, magang, perpustakaan, dashboard, dan administrasi internal.",
        examples: [
          "Sistem informasi sekolah",
          "Sistem manajemen magang",
          "Aplikasi perpustakaan",
          "Dashboard dan sistem administrasi",
        ],
        icon: "app",
        consultationMessage:
          "Halo AToM, saya ingin mendiskusikan pengembangan aplikasi khusus sesuai proses kerja kami.",
      },
      {
        id: "automation",
        number: "03",
        title: "Automation & Systems",
        description:
          "Sederhanakan pekerjaan berulang dan sambungkan informasi yang sebelumnya harus dikerjakan satu per satu.",
        problem:
          "Pekerjaan yang sama dilakukan berulang dan memakan waktu yang bisa digunakan untuk hal lain.",
        solution:
          "AToM mengidentifikasi alur yang dapat disederhanakan, lalu merancang sistem atau integrasi yang sesuai.",
        benefit:
          "Lebih sedikit pekerjaan manual, informasi lebih cepat tersedia, dan proses kerja lebih konsisten.",
        fit: "Cocok untuk otomasi alur kerja, pengolahan informasi, dan integrasi layanan digital.",
        examples: [
          "Otomasi alur kerja",
          "Pengolahan informasi",
          "Integrasi layanan digital",
          "Sistem otomasi sesuai kebutuhan",
        ],
        icon: "workflow",
        consultationMessage:
          "Halo AToM, saya ingin berkonsultasi tentang otomasi proses kerja dan sistem digital untuk organisasi kami.",
      },
    ] satisfies ServiceItem[],
  },

  servicePackages: {
    eyebrow: "Pilihan Paket",
    title: "Mulai dari Kebutuhan, Bukan dari Teknologi.",
    titleAccent: "Kebutuhan",
    description:
      "Tiga jalur awal yang membantu Anda memilih pendekatan. Detail ruang lingkup selalu dikonfirmasi sebelum proyek dimulai.",
    items: [
      {
        id: "starter",
        name: "Starter",
        audience: "UMKM dan bisnis kecil",
        description:
          "Website sederhana untuk membangun kehadiran digital dengan informasi bisnis yang jelas dan mudah dihubungi.",
        price: null,
        priceRef: "umkmOffer.price",
        priceNote: "Harga paket UMKM. Detail ruang lingkup dikonfirmasi sebelum proyek dimulai.",
        includes: [
          "Website responsif",
          "Informasi bisnis",
          "Menu atau katalog produk",
          "Lokasi dan kontak WhatsApp",
          "Hosting 1 tahun",
        ],
        limitations: [
          "Domain khusus belum dipastikan termasuk.",
          "Kebutuhan tambahan dibahas dan dikonfirmasi terlebih dahulu.",
        ],
        ctaLabel: "Pesan Website UMKM",
        whatsappMessage:
          "Halo AToM, saya tertarik dengan paket Starter / Website UMKM. Saya ingin mengetahui detail ruang lingkup dan langkah selanjutnya.",
      },
      {
        id: "business",
        name: "Business",
        audience: "Bisnis dan organisasi yang sudah berjalan",
        description:
          "Website bisnis dengan struktur informasi dan kebutuhan yang lebih lengkap sesuai proses Anda.",
        price: null,
        priceNote: "Harga belum ditetapkan secara tetap. Estimasi diberikan setelah ruang lingkup didiskusikan.",
        includes: [
          "Struktur informasi yang disesuaikan",
          "Halaman atau fitur sesuai kebutuhan",
          "Alur kontak dan pengelolaan konten",
          "Penyesuaian desain sesuai identitas",
        ],
        limitations: [
          "Biaya, timeline, dan cakupan fitur ditentukan setelah konsultasi.",
          "Tidak ada paket harga tetap untuk kategori ini.",
        ],
        ctaLabel: "Konsultasikan Kebutuhan",
        whatsappMessage:
          "Halo AToM, saya ingin mendiskusikan paket Business untuk website bisnis/organisasi kami. Boleh saya jelaskan kebutuhannya?",
      },
      {
        id: "custom",
        name: "Custom Solution",
        audience: "Sistem internal, sekolah, dan operasional khusus",
        description:
          "Aplikasi atau sistem otomasi yang dirancang mengikuti alur kerja dan kebutuhan spesifik Anda.",
        price: null,
        priceNote: "Tidak ada harga tetap. Estimasi mengikuti hasil analisis kebutuhan.",
        includes: [
          "Analisis proses kerja",
          "Rancangan sistem atau aplikasi",
          "Fitur sesuai ruang lingkup yang disepakati",
          "Dukungan sesuai ketentuan layanan",
        ],
        limitations: [
          "Ruang lingkup, biaya, dan waktu ditentukan setelah diskusi.",
          "Tidak menjanjikan fitur atau deadline sebelum kesepakatan.",
        ],
        ctaLabel: "Konsultasikan Kebutuhan",
        whatsappMessage:
          "Halo AToM, saya ingin mendiskusikan Custom Solution untuk sistem atau aplikasi khusus kami.",
      },
    ] as ServicePackage[],
  },

  portfolio: {
    eyebrow: "Portfolio",
    title: "Rancangan Proyek dan Solusi Digital.",
    description:
      "Berikut adalah contoh arah pengembangan yang dikerjakan AToM. Detail teknis, status, dan tautan demo akan diperbarui setelah dapat diverifikasi.",
    note: "Status proyek, daftar teknologi, dan screenshot pada halaman ini masih berupa konfigurasi awal dan perlu dikonfirmasi sebelum dipublikasikan.",
    caseStudyLabel: "Lihat Studi Kasus",
    discussionLabel: "Diskusikan Solusi Serupa",
    items: [
      {
        id: "atom-sinergi",
        name: "AToM SiNERGi",
        category: "Sistem Informasi",
        summary:
          "Sistem Informasi & Evaluasi Kerja Magang Mandiri untuk memusatkan pengelolaan data magang.",
        problem:
          "Kebutuhan akan satu tempat untuk mengelola data peserta magang dan catatan evaluasi kerja.",
        solution:
          "Rancangan sistem informasi dengan alur data magang, pencatatan evaluasi, dan tampilan ringkas untuk pemantauan.",
        benefit:
          "Data magang dan evaluasi dapat dikumpulkan dalam satu alur kerja yang lebih mudah dipantau.",
        features: [
          "Pencatatan data peserta",
          "Evaluasi kerja",
          "Ringkasan status magang",
        ],
        technologies: [],
        status: "Perlu dikonfirmasi",
        visual: "system",
        discussionMessage:
          "Halo AToM, saya tertarik dengan solusi serupa AToM SiNERGi untuk sistem informasi atau evaluasi kerja. Boleh kami diskusikan kebutuhannya?",
      },
      {
        id: "atom-prisma",
        name: "AToM PRiSMA",
        category: "Publikasi Informasi",
        summary:
          "Publikasi & Rancangan Informasi Sosial Mandiri untuk menyusun dan menyampaikan informasi secara terstruktur.",
        problem:
          "Kebutuhan akan wadah publikasi informasi sosial yang rapi dan mudah diakses.",
        solution:
          "Rancangan antarmuka publikasi dengan struktur konten yang jelas dan alur pembaharuan informasi.",
        benefit:
          "Informasi dapat disusun lebih rapi dan diakses dengan alur yang lebih jelas.",
        features: [
          "Struktur konten publikasi",
          "Halaman informasi",
          "Tampilan responsif",
        ],
        technologies: [],
        status: "Perlu dikonfirmasi",
        visual: "publication",
        discussionMessage:
          "Halo AToM, saya ingin mendiskusikan solusi serupa AToM PRiSMA untuk publikasi informasi di organisasi kami.",
      },
      {
        id: "schoolhub",
        name: "SchoolHub",
        category: "Sistem Sekolah",
        summary:
          "Rancangan pusat informasi sekolah untuk membantu pengelolaan dan akses informasi secara terpadu.",
        problem: "Kebutuhan akan akses informasi sekolah yang lebih teratur.",
        solution:
          "Konsep dashboard sekolah dengan pengelolaan informasi dan navigasi yang sederhana.",
        benefit:
          "Informasi sekolah dapat diakses melalui satu titik yang lebih teratur.",
        features: [
          "Dashboard informasi",
          "Navigasi ringkas",
          "Tampilan adaptif",
        ],
        technologies: [],
        status: "Perlu dikonfirmasi",
        visual: "hub",
        discussionMessage:
          "Halo AToM, saya ingin mendiskusikan solusi serupa SchoolHub untuk sistem informasi sekolah kami.",
      },
      {
        id: "perpustakaan-sekolah",
        name: "Aplikasi Perpustakaan Sekolah",
        category: "Aplikasi Internal",
        summary:
          "Aplikasi perpustakaan sekolah untuk membantu pengelolaan data dan pencarian koleksi.",
        problem: "Kebutuhan akan pengelolaan data koleksi perpustakaan yang lebih praktis.",
        solution:
          "Rancangan aplikasi dengan alur data buku, pencarian koleksi, dan tampilan administrasi.",
        benefit:
          "Pencarian dan pengelolaan koleksi dapat dilakukan dengan alur yang lebih jelas.",
        features: [
          "Data koleksi",
          "Pencarian buku",
          "Tampilan administrasi",
        ],
        technologies: [],
        status: "Perlu dikonfirmasi",
        visual: "library",
        discussionMessage:
          "Halo AToM, saya ingin mendiskusikan aplikasi perpustakaan serupa untuk kebutuhan sekolah kami.",
      },
    ] as PortfolioItem[],
  },

  umkmOffer: {
    badge: "Penawaran Spesial UMKM",
    title: "Mulai Bangun Kehadiran Digital Bisnis Anda.",
    titleAccent: "Digital",
    description:
      "Paket sederhana untuk UMKM yang ingin memiliki website dengan informasi bisnis yang jelas dan mudah dihubungi.",
    packageName: "Paket Website UMKM",
    price: "Rp500.000",
    priceNote: "Harga paket. Detail ruang lingkup dikonfirmasi sebelum proyek dimulai.",
    durationLabel: "Hosting 1 tahun",
    includes: [
      "Website UMKM responsif",
      "Informasi bisnis",
      "Menu atau katalog produk",
      "Lokasi bisnis",
      "Kontak WhatsApp",
      "Hosting selama 1 tahun",
    ],
    notes: [
      "Domain khusus belum dipastikan termasuk paket.",
      "Detail ruang lingkup dan kebutuhan tambahan akan dikonfirmasi sebelum proyek dimulai.",
      "Biaya perpanjangan hosting setelah periode awal akan dikonfirmasi kepada klien.",
    ],
    cta: "Pesan Website UMKM",
    whatsappMessage:
      "Halo AToM, saya tertarik memesan Paket Website UMKM (Rp500.000). Saya ingin mengetahui detail ruang lingkup dan langkah selanjutnya.",
  },

  customDevelopment: {
    title: "Punya Kebutuhan Sistem yang Lebih Spesifik?",
    description:
      "Setiap bisnis dan organisasi memiliki proses kerja yang berbeda. AToM membantu merancang dan membangun solusi digital berdasarkan kebutuhan tersebut.",
    needs: [
      "Sistem administrasi internal",
      "Sistem manajemen operasional",
      "Dashboard monitoring",
      "Aplikasi berbasis database",
      "Sistem informasi khusus",
      "Otomasi proses kerja",
    ],
    note: "Biaya proyek custom tidak ditetapkan secara tetap. Estimasi diberikan setelah ruang lingkup didiskusikan.",
    cta: "Diskusikan Kebutuhan Anda",
    whatsappMessage:
      "Halo AToM, saya ingin mendiskusikan kebutuhan sistem atau aplikasi khusus. Boleh saya jelaskan proses kerja dan ruang lingkupnya?",
  },

  whyUs: {
    eyebrow: "Mengapa AToM",
    title: "Alasan yang Bisa Kami Pertanggungjawabkan.",
    titleAccent: "Pertanggungjawabkan",
    description:
      "Kami tidak menjanjikan hasil yang belum bisa dibuktikan. Ini adalah cara kami bekerja yang dapat Anda cek sejak konsultasi awal.",
    items: [
      {
        title: "Solusi mengikuti kebutuhan",
        description:
          "Setiap ruang lingkup dibahas dari proses kerja Anda, bukan dari template yang disamakan untuk semua klien.",
      },
      {
        title: "Berangkat dari masalah",
        description:
          "Kami memulai dari masalah yang ingin diselesaikan, lalu menentukan fitur yang memang mendukung penyelesaiannya.",
      },
      {
        title: "Proses dan komunikasi terstruktur",
        description:
          "Tahapan kerja, ruang lingkup, dan masukan klien dibahas secara terbuka sejak awal proyek.",
      },
      {
        title: "Perhatian pada kualitas",
        description:
          "Hasil diperiksa sebelum diserahkan dan masukan klien ditangani sesuai kesepakatan ruang lingkup.",
      },
      {
        title: "Efisiensi operasional sebagai tujuan",
        description:
          "Solusi dirancang untuk mengurangi pekerjaan berulang dan menyatukan informasi yang sebelumnya tersebar.",
      },
    ] as AdvantageItem[],
  },

  affiliate: {
    title: "Bangun Penghasilan Bersama AToM.",
    titleAccent: "Bersama AToM.",
    description:
      "Kenal seseorang atau bisnis yang membutuhkan website maupun solusi digital? Hubungkan mereka dengan AToM dan dapatkan komisi dari proyek yang berhasil.",
    tiers: [
      {
        id: "referral",
        name: "Referral Partner",
        description:
          "Memperkenalkan calon klien kepada AToM.",
        initialCommission: 10,
        increment: 1,
        maximumCommission: 20,
      },
      {
        id: "referral-closing",
        name: "Referral & Closing Partner",
        description:
          "Memperkenalkan calon klien sekaligus membantu proses komunikasi dan closing.",
        initialCommission: 20,
        increment: 1,
        maximumCommission: 30,
      },
    ] satisfies AffiliateTier[],
    terms: [
      "Komisi dihitung dari pembayaran proyek yang diterima AToM, tidak termasuk biaya pihak ketiga.",
      "Komisi dibayarkan setelah proyek terlaksana dan pembayaran klien diterima.",
      "Kategori referral dan assisted closing tidak ditumpuk.",
      "Affiliate tidak boleh menjanjikan harga, fitur, atau deadline tanpa persetujuan AToM.",
      "Program dapat dihentikan untuk pendaftaran baru oleh AToM, dengan tetap menghormati komisi yang sudah menjadi hak affiliate.",
      "Detail atribusi calon klien, bukti referral, dan verifikasi kontribusi akan dikonfirmasi oleh AToM.",
    ],
    cta: "Gabung Program Affiliate",
    whatsappMessage:
      "Halo AToM, saya tertarik bergabung dengan Program Affiliate. Saya ingin mengetahui alur pendaftaran dan ketentuan selengkapnya.",
  },

  referral: {
    eyebrow: "Referral Program",
    title: "Rekomendasikan AToM, Dapatkan Apresiasi.",
    description:
      "Klien dan partner dapat merekomendasikan AToM kepada calon klien baru. Untuk tahap awal, kami siapkan konten dan jalur konsultasi — tanpa dashboard atau komisi otomatis.",
    points: [
      "Merekomendasikan calon klien yang membutuhkan solusi digital.",
      "AToM melakukan verifikasi dan mendiskusikan kebutuhan calon klien.",
      "Reward atau komisi dibahas sesuai ketentuan program yang berlaku.",
    ],
    cta: "Tanyakan Program Referral",
    whatsappMessage:
      "Halo AToM, saya ingin bertanya tentang Program Referral untuk klien atau mitra yang bisa saya rekomendasikan.",
  },

  partnership: {
    eyebrow: "Partnership Program",
    title: "Tumbuh Bersama Partner yang Melengkapi Layanan.",
    titleAccent: "Partner",
    description:
      "AToM membuka peluang kolaborasi dengan individu dan bisnis yang ingin memberikan solusi digital lebih lengkap kepada klien mereka.",
    audience: [
      "Graphic designer",
      "Photographer",
      "Social media specialist",
      "Freelancer",
      "Agency",
      "Event organizer",
      "Konsultan bisnis",
      "Penyedia layanan digital",
    ],
    collaboration: [
      "Kolaborasi proyek sesuai keahlian masing-masing.",
      "Potensi kerja sama white-label atas persetujuan kedua belah pihak.",
      "Diskusi ruang lingkup dan pembagian peran sebelum proyek dimulai.",
    ],
    note: "Belum ada jaringan partner yang diumumkan. Alur kerja sama dibahas melalui konsultasi.",
    cta: "Jadilah Partner AToM",
    whatsappMessage:
      "Halo AToM, saya tertarik menjadi partner AToM. Saya ingin mendiskusikan bentuk kolaborasi dan peluang white-label.",
  },

  /**
   * KAMPANYE / SCARCITY
   * Default kosong = tidak ada banner kampanye yang tampil.
   * Isi satu objek dengan active: true hanya setelah data kapasitas dan periode valid.
   */
  campaigns: [] as CampaignConfig[],

  process: {
    title: "Bagaimana Kami Bekerja?",
    description: "Alur kerja yang transparan, dari pemahaman kebutuhan hingga dukungan setelah penyerahan.",
    steps: [
      {
        number: "01",
        title: "Discovery & Konsultasi",
        description: "Mendengarkan kebutuhan, tujuan, dan masalah yang ingin diselesaikan.",
      },
      {
        number: "02",
        title: "Analisis Kebutuhan",
        description: "Memetakan proses kerja, pengguna, dan batasan yang relevan.",
      },
      {
        number: "03",
        title: "Perencanaan & Desain",
        description: "Menetapkan ruang lingkup, fitur, estimasi waktu, dan biaya.",
      },
      {
        number: "04",
        title: "Pengembangan",
        description: "Membangun solusi sesuai kesepakatan dan masukan yang disepakati.",
      },
      {
        number: "05",
        title: "Pengujian & QA",
        description: "Memeriksa fungsi utama dan memperbaiki temuan sebelum penyerahan.",
      },
      {
        number: "06",
        title: "Penyerahan & Dukungan",
        description: "Mempublikasikan atau menyerahkan hasil, lalu memberikan dukungan sesuai kesepakatan.",
      },
    ] satisfies ProcessStep[],
  },

  faq: {
    title: "Pertanyaan yang Sering Diajukan",
    description: "Jawaban jujur tentang biaya, proses, ruang lingkup, dan cara memulai kerja sama.",
    items: [
      {
        question: "Berapa biaya pembuatan website?",
        answer:
          "Biaya bergantung pada jenis dan ruang lingkup proyek. Untuk Paket Website UMKM, harga tercantum pada bagian penawaran. Untuk kebutuhan lain, estimasi diberikan setelah diskusi.",
      },
      {
        question: "Berapa lama proses pengerjaan?",
        answer:
          "Waktu pengerjaan bergantung pada kompleksitas dan ruang lingkup. Estimasi diberikan setelah kebutuhan Anda dikaji.",
      },
      {
        question: "Apakah AToM menerima proyek custom?",
        answer:
          "Ya. Aplikasi dan sistem khusus dirancang berdasarkan proses kerja klien. Ruang lingkup, fitur, dan estimasinya dibahas saat konsultasi.",
      },
      {
        question: "Apakah saya harus memahami teknologi?",
        answer:
          "Tidak. Kami menjelaskan kebutuhan dan proses dengan bahasa yang mudah dipahami. Keputusan teknis dibahas bersama pada tahap perencanaan.",
      },
      {
        question: "Apakah desain dapat disesuaikan?",
        answer:
          "Bisa. Penyesuaian desain dibahas dan disepakati sesuai identitas serta ruang lingkup proyek yang disetujui.",
      },
      {
        question: "Bagaimana proses pembayaran?",
        answer:
          "Mekanisme dan tahapan pembayaran dibahas saat konsultasi, lalu dituangkan dalam kesepakatan proyek.",
      },
      {
        question: "Apakah tersedia layanan maintenance?",
        answer:
          "Dukungan setelah peluncuran mengikuti ketentuan layanan yang disepakati. Opsi dan cakupannya dapat ditanyakan saat konsultasi.",
      },
      {
        question: "Apakah ada biaya domain dan hosting?",
        answer:
          "Paket Website UMKM mencakup hosting selama 1 tahun. Domain khusus belum dipastikan termasuk dan akan dikonfirmasi. Untuk proyek lain, ketentuan domain dan hosting dibahas saat perencanaan.",
      },
      {
        question: "Bagaimana jika saya membutuhkan perubahan setelah proyek selesai?",
        answer:
          "Perubahan di luar ruang lingkup yang disepakati dibahas terlebih dahulu, termasuk estimasi waktu dan biayanya, sebelum dikerjakan.",
      },
      {
        question: "Bagaimana cara memulai kerja sama dengan AToM?",
        answer:
          "Hubungi melalui WhatsApp atau isi form konsultasi dengan ringkasan kebutuhan. Tim AToM akan menindaklanjuti untuk mendiskusikan langkah berikutnya.",
      },
      {
        question: "Apakah AToM hanya membuat website?",
        answer:
          "Tidak. Selain website, AToM juga mengerjakan aplikasi khusus dan sistem otomasi. Rinciannya dapat dilihat pada bagian Layanan.",
      },
      {
        question: "Bagaimana cara bergabung menjadi affiliate?",
        answer:
          "Gunakan tombol Gabung Program Affiliate untuk menyampaikan minat melalui WhatsApp. Tim AToM akan menjelaskan alur pendaftaran dan verifikasinya.",
      },
    ] satisfies FaqItem[],
  },

  contactSection: {
    title: "Solusi Digital Berikutnya Dimulai di Sini.",
    titleAccent: "Dimulai di Sini.",
    description:
      "Ceritakan kebutuhan bisnis atau organisasi Anda. Mari diskusikan solusi digital yang paling sesuai dan tentukan langkah berikutnya bersama AToM.",
    whatsappCta: "Mulai Konsultasi",
    secondaryCta: "Hubungi Kami",
    whatsappMessage:
      "Halo AToM, saya ingin memulai konsultasi tentang kebutuhan website, aplikasi, atau sistem otomasi. Boleh saya ceritakan kebutuhannya?",
    formTitle: "Ceritakan Kebutuhan Anda",
    formDescription:
      "Form ini tidak menyimpan data di server. Isian Anda akan dirangkum menjadi pesan WhatsApp agar bisa dikirim langsung.",
  },

  footer: {
    description:
      "Penyedia solusi digital untuk website, aplikasi khusus, dan sistem otomasi sesuai kebutuhan nyata.",
  },
} as const;

export const whatsappConfigured = siteConfig.contact.whatsappNumber.trim().length > 0;
