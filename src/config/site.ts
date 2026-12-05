/**
 * SUMBER TUNGGAL KONTEN SOLVORA
 * -----------------------------
 * Semua teks publik berada di file ini. Komponen hanya membaca dari sini.
 * Tidak ada nomor WhatsApp, email, domain, komisi, atau hasil bisnis rekaan.
 * Konten lama AToM tetap ada di ./legacy.ts sebagai lapisan kompatibilitas.
 */

import { siteConfig as legacy } from "./legacy";

export type {
  IconName,
  ProjectStatus,
  CampaignType,
  NavItem,
  ServiceItem,
  PortfolioItem,
  ProblemItem,
  ServicePackage,
  AdvantageItem,
  CampaignConfig,
  AffiliateTier,
  FaqItem,
  ProcessStep,
} from "./legacy";

export type SolutionCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  examples: string[];
  icon: "globe" | "app" | "workflow" | "chart";
  whatsappMessage: string;
};

export type CaseStudyStatus =
  | "Prototype"
  | "In Development"
  | "Internal Use"
  | "Perlu dikonfirmasi";

export type CaseStudyVisual = "orders" | "publication" | "system" | "hub";

export type CaseStudy = {
  id: string;
  name: string;
  category: string;
  summary: string;
  /** Demo/public URL hanya diisi untuk proyek yang benar-benar sudah live. */
  demoUrl?: string;
  demoLabel?: string;
  /** Elemen antarmuka yang ditampilkan pada kartu — bukan klaim hasil. */
  showcase: string[];
  problem: string;
  approach: string;
  solution: string;
  implementation: string;
  features: string[];
  technologies: string[];
  status: CaseStudyStatus;
  visual: CaseStudyVisual;
  image?: string;
  imageAlt?: string;
  discussionMessage: string;
};

export type BusinessNeed = {
  id: string;
  label: string;
  description: string;
  whatsappMessage: string;
};

export type InsightContentBlock = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type InsightArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  introduction: string[];
  content: InsightContentBlock[];
  /** Cover ilustratif ringan berbasis CSS — bukan gambar artikel nyata. */
  visual: "website" | "orders" | "system" | "inventory" | "automation" | "strategy";
  /** URL carousel spesifik; kosongkan bila belum tayang, fallback ke profil. */
  instagramUrl?: string;
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
  status: "published" | "draft";
};

const solvora = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  brand: {
    name: "SOLVORA",
    fullName: "Digital Business Solutions",
    category: "Digital Business Solutions",
    essence: "Simplifying Business Through Technology.",
    tagline: "Bisnis Lebih Teratur. Bertumbuh Lebih Mudah.",
    description:
      "SOLVORA membantu UMKM dan bisnis yang sedang berkembang menyelesaikan masalah operasional, administrasi, dan alur kerja melalui solusi digital yang praktis, terukur, dan sesuai kebutuhan bisnis.",
    positioning:
      "SOLVORA bukan sekadar jasa pembuatan website. Kami adalah partner solusi digital yang membantu bisnis bekerja lebih terstruktur dan efisien.",
    philosophy:
      "Problem First, Technology Second. Kami memahami kebutuhan bisnis lebih dulu, lalu merancang solusi yang paling relevan.",
    principles: [
      "Problem First, Technology Second.",
      "Setiap bisnis memiliki kebutuhan berbeda.",
      "Tidak semua masalah membutuhkan aplikasi custom.",
      "Solusi harus sesuai dengan skala dan kondisi bisnis.",
      "Teknologi harus menyederhanakan pekerjaan, bukan menambah kerumitan.",
    ],
    approachExamples: [
      { need: "Kebutuhan masih sederhana", solution: "Spreadsheet terstruktur" },
      { need: "Pelaporan masih manual", solution: "Dashboard & automation" },
      { need: "Pesanan dan stok mulai kompleks", solution: "Sistem manajemen bisnis" },
      { need: "Proses bisnis memiliki kebutuhan khusus", solution: "Custom business system" },
    ],
    audience: [
      "UMKM produksi dan manufaktur skala kecil",
      "Retail dan perdagangan",
      "Bisnis jasa",
      "F&B",
      "Bisnis yang sedang berkembang dan mulai membutuhkan sistem operasional",
    ],
    /** Aset resmi hasil ekstraksi dari brand board SOLVORA. */
    logo: {
      main: "/brand/solvora-logo.png",
      light: "/brand/solvora-logo-light.png",
      full: "/brand/solvora-logo-full.png",
      icon: "/brand/solvora-icon.png",
      iconLight: "/brand/solvora-icon-light.png",
    },
  },

  contact: {
    /** Nomor WhatsApp bisnis terbaru (dari pemilik): 089679480637. */
    whatsappNumber: "6289679480637",
    email: "",
    instagram: "solvoraidc",
    domain: "",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/solutions" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],

  navCta: "Konsultasi Sekarang",

  hero: {
    eyebrow: "Digital Business Solutions",
    headline: "Teknologi yang Bekerja untuk Kebutuhan Bisnis Anda.",
    headlineAccent: "Bekerja untuk",
    subheadline:
      "Setiap bisnis memiliki tantangan yang berbeda. SOLVORA membantu Anda menyederhanakan pekerjaan, menata operasional, dan membangun sistem digital yang sesuai dengan kebutuhan bisnis.",
    primaryCta: "Konsultasikan Bisnis Anda",
    secondaryCta: "Lihat Solusi Kami",
    capabilities: ["Business Management", "Automation", "Digital Presence", "Custom Systems"],
  },

  solutions: {
    eyebrow: "OUR SOLUTIONS",
    title: "Solusi Digital untuk Setiap Kebutuhan Bisnis.",
    titleAccent: "Setiap Kebutuhan",
    description:
      "Kami tidak memaksakan satu teknologi untuk semua masalah. Kami memahami kebutuhan bisnis Anda terlebih dahulu, kemudian merancang solusi yang paling relevan.",
    ctaLabel: "Pelajari Solusi",
    items: [
      {
        id: "management",
        number: "01",
        title: "Business Management Solutions",
        description:
          "Kelola aktivitas bisnis dengan lebih terstruktur melalui sistem yang membantu Anda memantau dan mengendalikan operasional.",
        examples: [
          "Order Management",
          "Inventory Management",
          "Business Dashboard",
          "Sales & Financial Tracking",
          "Production Management",
          "Reporting System",
        ],
        icon: "app",
        whatsappMessage:
          "Halo SOLVORA, saya ingin berkonsultasi tentang Business Management Solutions untuk operasional bisnis kami.",
      },
      {
        id: "automation",
        number: "02",
        title: "Business Process Automation",
        description:
          "Kurangi pekerjaan berulang dan sederhanakan proses administrasi agar waktu dan tenaga dapat digunakan untuk hal yang lebih penting.",
        examples: [
          "Workflow Automation",
          "Automated Reporting",
          "Data Integration",
          "Notification Automation",
          "Administrative Automation",
        ],
        icon: "workflow",
        whatsappMessage:
          "Halo SOLVORA, saya ingin mendiskusikan otomatisasi proses dan administrasi bisnis kami.",
      },
      {
        id: "presence",
        number: "03",
        title: "Digital Presence & Sales Solutions",
        description:
          "Bangun kehadiran digital yang profesional agar bisnis lebih mudah ditemukan, dipercaya, dan dijangkau pelanggan.",
        examples: [
          "Business Website",
          "Landing Page",
          "Digital Catalog",
          "Product Showcase",
          "Lead Generation Website",
        ],
        icon: "globe",
        whatsappMessage:
          "Halo SOLVORA, saya ingin berkonsultasi tentang website atau kehadiran digital bisnis kami.",
      },
      {
        id: "custom",
        number: "04",
        title: "Custom Business Systems",
        description:
          "Bangun sistem digital yang dirancang berdasarkan alur kerja dan kebutuhan spesifik bisnis Anda.",
        examples: [
          "Custom Web Application",
          "Internal Management System",
          "Customer Management",
          "Employee Management",
          "Operational Information System",
        ],
        icon: "chart",
        whatsappMessage:
          "Halo SOLVORA, kami memiliki alur kerja khusus dan ingin mendiskusikan custom business system.",
      },
    ] as SolutionCategory[],
  },

  caseStudies: {
    eyebrow: "SELECTED WORKS",
    title: "Proyek dan Solusi yang Kami Bangun.",
    titleAccent: "Kami Bangun",
    description:
      "Setiap proyek dimulai dari kebutuhan yang berbeda. Berikut beberapa karya dan sistem yang kami kembangkan untuk menyelesaikan tantangan digital dan operasional.",
    note: "Status ditampilkan apa adanya. Ilustrasi pada kartu adalah mockup representatif, bukan screenshot klien. Tidak ada klaim pengguna, pendapatan, atau efisiensi tanpa pengukuran.",
    items: [
      {
        id: "mf-sport-apparel",
        name: "MF SPORT APPAREL",
        category: "Business Management / Order Management",
        summary:
          "Sistem pengelolaan pesanan apparel yang membantu menyusun informasi pesanan, ukuran, pembayaran, dan proses produksi dalam satu alur kerja yang lebih terstruktur.",
        demoUrl:
          "https://script.google.com/macros/s/AKfycbylP8ELU2Yrb5WoP868SwopBkHwWaaf-VMAu17j3O5UxT_XAiF_MKEzpy4OEYUeAtCm/exec",
        demoLabel: "Lihat Project",
        showcase: ["Order management interface", "Data ukuran & pesanan", "Status pembayaran", "Informasi produksi"],
        problem:
          "Informasi pesanan, ukuran, pembayaran, dan produksi perlu disusun dalam satu alur agar lebih mudah dipantau.",
        approach:
          "Memetakan tahapan pesanan apparel dan kebutuhan kontrol, lalu menyusun struktur workbook yang dapat dipakai berulang.",
        solution:
          "Workbook dengan lembar INPUT PO, DETAIL ORDER, PEMBAYARAN, ANALISA MODAL, CONTROL PO, DASHBOARD, MASTER HARGA, dan PETUNJUK.",
        implementation:
          "Artefak workbook telah disusun. Status penggunaan produksi perlu dikonfirmasi sebelum diklaim sebagai sistem yang dipakai klien.",
        features: ["Input PO", "Data ukuran", "Kontrol pembayaran", "Analisa modal", "Dashboard"],
        technologies: ["Spreadsheet"],
        status: "Prototype",
        visual: "orders",
        discussionMessage:
          "Halo SOLVORA, saya tertarik dengan solusi pengelolaan pesanan seperti MF SPORT APPAREL. Boleh kami diskusikan kebutuhan bisnis kami?",
      },
      {
        id: "atom-prisma",
        name: "AToM PRiSMA",
        category: "Digital Publishing / Content Management",
        summary:
          "Platform untuk membantu proses perancangan dan pengelolaan publikasi informasi melalui template, aset visual, dan alur kerja digital.",
        showcase: ["Template studio", "Preview desain publikasi", "Pengelolaan aset", "Interface aplikasi"],
        problem:
          "Pegawai membutuhkan cara yang lebih rapi untuk mengunggah foto, memilih template, mengisi informasi acara, dan mengunduh hasil publikasi.",
        approach:
          "Memetakan alur pembuatan materi publikasi, lalu merancang antarmuka dan modul pengolahan gambar yang sesuai.",
        solution:
          "Aplikasi web dengan alur unggah media, pengelolaan proyek, template, rendering gambar, autentikasi, dan audit.",
        implementation:
          "Dibangun sebagai aplikasi internal dengan pengujian otomatis. Tidak dipublikasikan secara publik dan bukan proyek klien berbayar.",
        features: ["Unggah media", "Template publikasi", "Rendering gambar", "Audit"],
        technologies: ["Python", "Flask", "SQLAlchemy", "Pillow"],
        status: "Internal Use",
        visual: "publication",
        discussionMessage:
          "Halo SOLVORA, saya ingin mendiskusikan platform publikasi serupa AToM PRiSMA untuk organisasi kami.",
      },
      {
        id: "atom-sinergi",
        name: "AToM SiNERGi",
        category: "Operational Management System",
        summary:
          "Sistem informasi dan evaluasi kerja magang mandiri yang membantu koordinasi aktivitas, pengelolaan tugas, dan pemantauan kehadiran dalam satu platform.",
        showcase: ["Dashboard", "Task management", "Presence monitoring", "Role-based interface"],
        problem:
          "Data peserta, tugas, laporan, dan riwayat bantuan perlu dikelola dalam satu tempat yang dapat dipantau.",
        approach:
          "Memetakan peran pengguna dan alur kerja magang, lalu membangun sistem bertahap yang berjalan di jaringan lokal.",
        solution:
          "Aplikasi web dengan pencatatan peserta, penugasan, kalender, request help, laporan, export CSV, dan audit viewer.",
        implementation:
          "Pengembangan berjalan bertahap. Fitur laporan dan operasi admin telah dibangun; tahap kesiapan rilis masih berlangsung.",
        features: ["Dashboard", "Manajemen tugas", "Pemantauan kehadiran", "Role-based access"],
        technologies: ["Python", "Flask", "SQLAlchemy", "SQLite"],
        status: "In Development",
        visual: "system",
        discussionMessage:
          "Halo SOLVORA, saya ingin mendiskusikan sistem operasional internal seperti AToM SiNERGi untuk organisasi kami.",
      },
    ] as CaseStudy[],
  },

  pricing: {
    eyebrow: "START YOUR DIGITAL JOURNEY",
    title: "Mulai Bangun Kehadiran Digital Bisnis Anda.",
    titleAccent: "Kehadiran Digital",
    description:
      "Solusi digital tidak harus dimulai dari investasi besar. Pilih titik awal yang sesuai dengan kebutuhan bisnis Anda.",
    packageName: "Business Website Starter",
    price: "Mulai dari Rp500.000",
    priceNote:
      "Harga awal untuk paket website starter. Bukan harga untuk seluruh jenis layanan.",
    descriptionPackage:
      "Website sederhana dan profesional untuk membantu bisnis Anda tampil lebih meyakinkan di dunia digital.",
    includes: [
      "Responsive business landing page",
      "Informasi bisnis dan layanan",
      "Kontak dan integrasi WhatsApp",
      "Basic SEO setup",
      "Deployment sesuai cakupan paket",
    ],
    note: "Harga akhir mengikuti kebutuhan dan ruang lingkup proyek. Fitur, jumlah halaman, domain, hosting, maintenance, dan integrasi tambahan dikonfirmasi terlebih dahulu. Tidak ada harga tetap untuk layanan custom.",
    ctaLabel: "Konsultasikan Paket Ini",
    whatsappMessage:
      "Halo SOLVORA, saya tertarik dengan Business Website Starter (mulai dari Rp500.000). Saya ingin mengetahui detail ruang lingkup dan langkah selanjutnya.",
  },

  businessNeeds: {
    eyebrow: "FIND YOUR SOLUTION",
    title: "Punya Kebutuhan Sistem yang Lebih Spesifik?",
    titleAccent: "Lebih Spesifik",
    description:
      "Setiap bisnis memiliki tantangan yang berbeda. Ceritakan bagaimana bisnis Anda berjalan dan bagian mana yang ingin disederhanakan.",
    ctaLabel: "Diskusikan Kebutuhan Anda",
    items: [
      {
        id: "orders",
        label: "Pengelolaan pesanan dan pelanggan",
        description: "Rapikan alur pesanan, data pelanggan, dan tindak lanjut.",
        whatsappMessage: "Halo SOLVORA, kami ingin mendiskusikan pengelolaan pesanan dan pelanggan.",
      },
      {
        id: "inventory",
        label: "Pengelolaan stok dan inventaris",
        description: "Pantau stok dan pergerakan barang dengan lebih jelas.",
        whatsappMessage: "Halo SOLVORA, kami ingin mendiskusikan sistem stok dan inventaris.",
      },
      {
        id: "monitoring",
        label: "Monitoring operasional bisnis",
        description: "Lihat ringkasan aktivitas bisnis dalam satu tampilan.",
        whatsappMessage: "Halo SOLVORA, kami ingin mendiskusikan dashboard monitoring operasional.",
      },
      {
        id: "automation",
        label: "Otomatisasi pekerjaan berulang",
        description: "Kurangi administrasi manual yang dikerjakan berulang.",
        whatsappMessage: "Halo SOLVORA, kami ingin mendiskusikan otomatisasi pekerjaan berulang.",
      },
      {
        id: "digital",
        label: "Website dan kehadiran digital",
        description: "Bantu pelanggan menemukan dan menghubungi bisnis Anda.",
        whatsappMessage: "Halo SOLVORA, kami ingin mendiskusikan website dan kehadiran digital bisnis.",
      },
      {
        id: "custom",
        label: "Sistem khusus sesuai kebutuhan bisnis",
        description: "Bangun sistem yang mengikuti alur kerja Anda.",
        whatsappMessage: "Halo SOLVORA, kami memiliki kebutuhan sistem khusus dan ingin mendiskusikannya.",
      },
    ] as BusinessNeed[],
  },

  partnership: {
    eyebrow: "PARTNER WITH SOLVORA",
    title: "Bangun Penghasilan Bersama Solusi Digital.",
    titleAccent: "Bersama Solusi Digital",
    description:
      "Kenal dengan pemilik bisnis yang membutuhkan solusi digital? Bergabunglah dalam jaringan kemitraan SOLVORA dan bantu lebih banyak bisnis menemukan solusi yang tepat.",
    ctaLabel: "Gabung Program Kemitraan",
    cta: "Gabung Program Kemitraan",
    audience: [
      "Graphic designer",
      "Photographer",
      "Social media specialist",
      "Freelancer",
      "Agency",
      "Konsultan bisnis",
      "Penyedia layanan digital",
    ],
    collaboration: [
      "Kolaborasi proyek sesuai keahlian masing-masing.",
      "Diskusi ruang lingkup dan pembagian peran sebelum proyek dimulai.",
    ],
    whatsappMessage:
      "Halo SOLVORA, saya tertarik bergabung dalam program kemitraan. Saya ingin mengetahui alur dan ketentuannya.",
    note: "Detail komisi, reward, dan ketentuan program dibahas melalui konsultasi dan belum ditetapkan secara publik.",
    types: [
      {
        name: "Referral Partner",
        description: "Rekomendasikan calon klien yang membutuhkan solusi digital kepada SOLVORA.",
      },
      {
        name: "Referral & Closing Partner",
        description:
          "Berpartisipasi lebih aktif dalam proses komunikasi dan pengembangan peluang bersama SOLVORA.",
      },
    ],
  },

  process: {
    eyebrow: "OUR WORKFLOW",
    title: "Bagaimana Kami Bekerja?",
    titleAccent: "Kami Bekerja",
    description:
      "Alur kerja sederhana yang dirancang untuk memastikan setiap solusi benar-benar sesuai dengan kebutuhan bisnis Anda.",
    steps: [
      { number: "01", title: "Konsultasi", description: "Memahami kebutuhan, tantangan, dan kondisi bisnis." },
      { number: "02", title: "Perencanaan", description: "Menganalisis masalah dan menentukan pendekatan solusi." },
      { number: "03", title: "Pengembangan", description: "Membangun solusi berdasarkan ruang lingkup yang disepakati." },
      { number: "04", title: "Review", description: "Melakukan evaluasi dan penyesuaian bersama klien." },
      { number: "05", title: "Deployment", description: "Menyiapkan solusi agar dapat digunakan." },
      { number: "06", title: "Support", description: "Memberikan dukungan sesuai kesepakatan layanan." },
    ],
  },

  insights: {
    eyebrow: "BUSINESS INSIGHTS",
    title: "Wawasan Digital untuk Bisnis yang Terus Bertumbuh.",
    titleAccent: "Terus Bertumbuh",
    description:
      "Temukan perspektif, panduan, dan solusi praktis untuk membantu bisnis bekerja lebih terstruktur, efisien, dan siap berkembang.",
    /** Fallback resmi bila URL carousel artikel belum tersedia. */
    instagramUrl: "https://www.instagram.com/solvoraidc/",
    emptyState: {
      eyebrow: "SOLVORA INSIGHTS",
      title: "Belajar dari Masalah, Bukan dari Teknologi.",
      description: [
        "Setiap artikel di sini berangkat dari pertanyaan yang sering muncul di lapangan: mengapa pesanan terlewat, mengapa stok sulit dipantau, dan kapan teknologi benar-benar membantu.",
        "Kami menuliskannya dengan bahasa pemilik bisnis, bukan bahasa teknologi. Tujuannya agar Anda bisa mengambil keputusan yang lebih tenang.",
      ],
      cta: {
        headline: "Punya Tantangan dalam Mengelola Bisnis?",
        description:
          "Ceritakan kebutuhan dan tantangan bisnis Anda. Kami akan membantu mengidentifikasi pendekatan teknologi yang paling sesuai.",
        label: "Konsultasikan Kebutuhan Anda",
      },
    },
    categories: [
      "Business Management",
      "Digital Transformation",
      "Business Automation",
      "Business Systems",
      "Business Growth",
    ],
    /**
     * Knowledge hub statis. Tambah artikel baru cukup dengan menambah objek;
     * `status: draft` menyembunyikannya dari listing, detail, dan sitemap.
     * Tidak ada tanggal/author fiktif dan tidak ada URL carousel rekaan.
     */
    articles: [
      {
        slug: "kapan-umkm-perlu-website",
        title: "Kapan Bisnis UMKM Perlu Memiliki Website?",
        category: "Digital Presence",
        excerpt:
          "Calon pelanggan sering mencari informasi sebelum menghubungi bisnis. Kami bahas tanda-tanda sederhana bahwa Anda sudah perlu website, bukan hanya media sosial.",
        introduction: [
          "Tidak setiap bisnis harus langsung memiliki website. Toko yang baru berdiri dan masih melayani pelanggan tetap bisa berjalan dengan media sosial dan WhatsApp.",
          "Namun, ada titik ketika informasi yang tersebar mulai menyulitkan calon pelanggan. Di titik itulah website menjadi alat yang membantu, bukan sekadar pelengkap.",
        ],
        visual: "website",
        relatedSlugs: ["apakah-semua-bisnis-perlu-aplikasi", "menyederhanakan-administrasi-umkm"],
        seoTitle: "Kapan UMKM Perlu Website? | SOLVORA Insights",
        seoDescription:
          "Tanda-tanda bisnis UMKM sudah membutuhkan website profesional: informasi sulit ditemukan, pertanyaan berulang, dan kanal digital yang belum terpusat.",
        status: "published",
        content: [
          {
            heading: "Tanda yang paling sering muncul",
            paragraphs: [
              "Perhatikan pertanyaan yang berulang. Jika calon pelanggan terus bertanya soal harga, ukuran, jam buka, lokasi, atau cara pemesanan, berarti informasi dasar belum mudah diakses.",
              "Tanda lain adalah informasi yang terbagi di banyak tempat: katalog di media sosial, alamat di chat, dan daftar harga di foto yang harus dikirim ulang. Calon pelanggan tidak selalu punya waktu untuk merangkainya sendiri.",
            ],
            list: [
              "Informasi produk baru tersedia setelah pelanggan bertanya.",
              "Calon pelanggan sulit menemukan lokasi, jam operasional, atau kontak.",
              "Media sosial penuh, tetapi informasi penting mudah terdorong ke bawah.",
            ],
          },
          {
            heading: "Website bukan pengganti media sosial",
            paragraphs: [
              "Media sosial sangat baik untuk menjangkau orang dan membangun kedekatan. Website berperan berbeda: menjadi tempat tetap yang Anda kendalikan, tempat informasi disusun rapi, dan tempat pengunjung mengambil langkah berikutnya.",
              "Keduanya bisa saling melengkapi. Media sosial mengarahkan orang, website menjelaskan bisnis secara lengkap dan konsisten.",
            ],
          },
          {
            heading: "Mulai dari yang benar-benar dibutuhkan",
            paragraphs: [
              "Website pertama tidak perlu kompleks. Satu halaman yang memuat penjelasan bisnis, produk atau layanan, lokasi, dan tombol WhatsApp sudah bisa membantu banyak UMKM.",
              "Fitur tambahan bisa menyusul saat kebutuhan terbukti. Menyusun struktur yang jelas sejak awal lebih penting daripada menumpuk fitur yang belum terpakai.",
            ],
          },
          {
            heading: "Kesimpulan",
            paragraphs: [
              "Bisnis membutuhkan website ketika informasi mulai sulit ditemukan dan pertanyaan yang sama terus berulang. SOLVORA biasanya memulai dari pemetaan informasi yang Anda miliki, lalu menentukan apakah website adalah langkah yang paling tepat — atau justru solusi lain yang lebih sederhana.",
            ],
          },
        ],
      },
      {
        slug: "pencatatan-pesanan-terstruktur",
        title: "Pesanan Semakin Banyak, Mengapa Pencatatannya Harus Lebih Terstruktur?",
        category: "Business Management",
        excerpt:
          "Catatan yang tersebar di chat mudah terlewat saat pesanan meningkat. Kami bahas cara menyusun alur pencatatan agar status pesanan tetap jelas.",
        introduction: [
          "Saat jumlah pesanan masih sedikit, mencatat di chat atau kertas terasa cepat. Masalah muncul ketika pesanan datang dari beberapa kanal dan statusnya berubah-ubah.",
          "Pencatatan yang rapi bukan soal tampilan yang rumit. Yang terpenting adalah setiap orang bisa melihat pesanan yang sama dan statusnya dengan cara yang sama.",
        ],
        visual: "orders",
        relatedSlugs: ["spreadsheet-atau-aplikasi-custom", "menyederhanakan-administrasi-umkm"],
        seoTitle: "Mengapa Pencatatan Pesanan Perlu Terstruktur? | SOLVORA",
        seoDescription:
          "Pesanan yang tersebar di chat mudah terlewat. Pelajari informasi minimum yang perlu dicatat dan cara memilih alur yang sesuai dengan skala bisnis.",
        status: "published",
        content: [
          {
            heading: "Ketika chat tidak lagi cukup",
            paragraphs: [
              "Chat menyimpan percakapan, bukan ringkasan. Pesanan yang sudah dibalas, sedang diproduksi, dan siap dikirim bisa tercampur dalam satu alur pesan yang sama.",
              "Akibatnya, tim mengulang pertanyaan, pelanggan menunggu tanpa kabar, dan pemilik bisnis baru menyadari ada pesanan yang terlewat saat meninjau ulang percakapan.",
            ],
          },
          {
            heading: "Informasi minimum yang perlu konsisten",
            paragraphs: [
              "Anda tidak perlu langsung membangun sistem besar. Mulailah dengan menyepakati beberapa informasi yang harus ada di setiap pesanan.",
            ],
            list: [
              "Identitas pelanggan dan kanal asal pesanan.",
              "Produk, jumlah, ukuran, atau variasi yang dipesan.",
              "Status pesanan yang jelas: masuk, diproses, siap, atau selesai.",
              "Catatan pembayaran dan perkiraan penyerahan.",
            ],
          },
          {
            heading: "Pilih alur yang bisa dijalankan tim",
            paragraphs: [
              "Jika tim masih kecil, spreadsheet terstruktur dengan kolom yang konsisten sering lebih efektif daripada aplikasi yang belum terbiasa dipakai. Kuncinya adalah disiplin mengisi dan melihat data yang sama.",
              "Ketika jumlah pesanan dan orang yang terlibat bertambah, barulah pertimbangkan dashboard atau sistem yang mengotomatisasi ringkasan dan notifikasi.",
            ],
          },
          {
            heading: "Kesimpulan",
            paragraphs: [
              "Pencatatan yang baik membantu bisnis melihat pekerjaan yang sedang berjalan, bukan sekadar menyimpan arsip. SOLVORA selalu memulai dari alur pesanan Anda saat ini, lalu mencari bentuk pencatatan paling sederhana yang tetap bisa dipakai sehari-hari.",
            ],
          },
        ],
      },
      {
        slug: "spreadsheet-atau-aplikasi-custom",
        title: "Spreadsheet atau Aplikasi Custom: Solusi Mana yang Tepat untuk Bisnis Anda?",
        category: "Business Systems",
        excerpt:
          "Spreadsheet membantu memulai, tetapi mulai terbatas saat data dan pengguna bertambah. Kami bahas cara menilai kapan sistem khusus lebih masuk akal.",
        introduction: [
          "Pertanyaan ini hampir selalu muncul dalam konsultasi. Jawabannya tidak selalu aplikasi custom, dan tidak pula selalu spreadsheet.",
          "Keduanya adalah alat. Yang perlu dinilai adalah kebutuhan bisnis: seberapa besar data, berapa orang yang menggunakannya, dan seberapa sering alur kerja berubah.",
        ],
        visual: "system",
        relatedSlugs: ["pencatatan-pesanan-terstruktur", "apakah-semua-bisnis-perlu-aplikasi"],
        seoTitle: "Spreadsheet atau Aplikasi Custom? | SOLVORA Insights",
        seoDescription:
          "Panduan memilih antara spreadsheet dan aplikasi custom berdasarkan jumlah data, pengguna, dan kompleksitas alur kerja bisnis.",
        status: "published",
        content: [
          {
            heading: "Kapan spreadsheet masih tepat",
            paragraphs: [
              "Spreadsheet sangat berguna untuk memulai. Biayanya rendah, mudah disalin, dan bisa disesuaikan dengan cepat saat proses belum stabil.",
              "Untuk pencatatan harian dengan jumlah baris dan pengguna yang masih terbatas, spreadsheet yang rapi sering sudah cukup membantu.",
            ],
          },
          {
            heading: "Tanda spreadsheet mulai memberi batas",
            paragraphs: [
              "Kesulitan biasanya muncul ketika beberapa orang mengubah file yang sama, rumus menjadi sulit dilacak, atau ringkasan harus dibuat ulang setiap hari.",
              "Pada titik ini, masalahnya bukan lagi pada spreadsheet, melainkan pada alur kerja yang sudah lebih kompleks dari alat yang dipakai.",
            ],
            list: [
              "Beberapa versi file beredar dan tidak jelas mana yang terbaru.",
              "Rekap harian memakan waktu lebih lama dari pekerjaan inti.",
              "Akses dan hak ubah sulit dibatasi sesuai peran.",
            ],
          },
          {
            heading: "Kapan sistem khusus masuk akal",
            paragraphs: [
              "Aplikasi custom mulai bernilai ketika ada alur kerja yang khas, beberapa bagian harus terhubung, atau aturan bisnis tidak bisa disederhanakan menjadi kolom spreadsheet.",
              "Sistem juga bisa membantu jika Anda ingin proses berjalan konsisten tanpa bergantung pada satu orang yang memahami file.",
            ],
          },
          {
            heading: "Kesimpulan",
            paragraphs: [
              "Pilih alat seukuran masalahnya. Spreadsheet yang terstruktur sering menjadi langkah awal yang baik; sistem khusus menjadi pilihan ketika alur kerja menuntutnya. Di SOLVORA, rekomendasi teknologi selalu mengikuti hasil pemetaan kebutuhan, bukan sebaliknya.",
            ],
          },
        ],
      },
      {
        slug: "tanda-bisnis-perlu-sistem-inventory",
        title: "5 Tanda Bisnis Anda Membutuhkan Sistem Inventory",
        category: "Inventory Management",
        excerpt:
          "Stok sering baru terasa bermasalah saat barang habis atau data tidak cocok. Kami bahas tanda awal bahwa inventaris perlu dirapikan.",
        introduction: [
          "Inventaris sering menjadi masalah yang terasa mendadak. Barang yang dikira masih ada ternyata habis, atau stok yang tercatat tidak sesuai dengan kondisi di gudang.",
          "Sebelum memutuskan membeli sistem, ada baiknya mengenali tanda-tanda bahwa pengelolaan stok mulai membutuhkan alur yang lebih jelas.",
        ],
        visual: "inventory",
        relatedSlugs: ["pencatatan-pesanan-terstruktur", "spreadsheet-atau-aplikasi-custom"],
        seoTitle: "Tanda Bisnis Perlu Sistem Inventory | SOLVORA",
        seoDescription:
          "Lima tanda bahwa pengelolaan stok mulai perlu dirapikan: stok sulit dipantau, data tidak konsisten, barang habis, pencatatan berulang, dan keputusan pembelian menebak.",
        status: "published",
        content: [
          {
            heading: "Tanda-tanda yang perlu diperhatikan",
            paragraphs: [
              "Tanda pertama adalah stok baru dicek ketika ada pesanan. Tanda kedua adalah data di buku, spreadsheet, dan kondisi lapangan tidak pernah sama persis. Keduanya membuat tim sulit mempercayai angka yang ada.",
              "Tanda berikutnya muncul dalam keseharian: barang tertentu habis di saat ramai, barang lain menumpuk, dan keputusan pembelian masih mengandalkan perkiraan.",
            ],
            list: [
              "Stok dicek hanya saat ada pesanan masuk.",
              "Catatan stok berbeda antar tempat atau antar orang.",
              "Barang sering habis mendadak atau justru menumpuk.",
              "Tim mengulang pencatatan yang sama setiap hari.",
              "Keputusan pembelian masih berdasarkan ingatan, bukan data.",
            ],
          },
          {
            heading: "Mulai dari alur, bukan dari aplikasi",
            paragraphs: [
              "Sebelum memilih sistem, tetapkan dulu apa yang dihitung: barang masuk, barang keluar, stok minimum, dan siapa yang berhak mengubah data.",
              "Dengan aturan yang jelas, alat sederhana pun bisa membantu. Tanpa aturan, sistem apa pun akan tetap menghasilkan data yang tidak konsisten.",
            ],
          },
          {
            heading: "Kesimpulan",
            paragraphs: [
              "Sistem inventory membantu ketika data stok perlu dipercaya bersama, bukan hanya disimpan. SOLVORA biasanya memulai dari pemetaan alur barang, lalu menentukan apakah pencatatan yang lebih rapi sudah cukup atau memang dibutuhkan sistem yang lebih terstruktur.",
            ],
          },
        ],
      },
      {
        slug: "menyederhanakan-administrasi-umkm",
        title: "Administrasi UMKM Terasa Rumit? Ini Cara Menyederhanakannya",
        category: "Business Automation",
        excerpt:
          "Form, rekap, dan laporan yang dikerjakan berulang menyita waktu. Kami bahas pendekatan sederhana untuk menata pekerjaan administratif harian.",
        introduction: [
          "Administrasi sering tidak terasa berat saat dilakukan sekali. Yang melelahkan adalah mengerjakannya berulang: mencatat ulang, menyalin data, dan menyusun ringkasan yang sama.",
          "Menyederhanakannya tidak selalu berarti menambah aplikasi. Sering kali yang dibutuhkan adalah menyepakati apa yang dicatat dan di mana datanya disimpan.",
        ],
        visual: "automation",
        relatedSlugs: ["pencatatan-pesanan-terstruktur", "kapan-umkm-perlu-website"],
        seoTitle: "Cara Menyederhanakan Administrasi UMKM | SOLVORA",
        seoDescription:
          "Pendekatan praktis menata data, dokumen, dan pekerjaan administratif berulang agar bisnis lebih terstruktur tanpa langsung menambah sistem rumit.",
        status: "published",
        content: [
          {
            heading: "Pisahkan yang perlu dicatat dan yang bisa diringkas",
            paragraphs: [
              "Mulailah dengan daftar pekerjaan administratif yang benar-benar diperlukan. Pisahkan data yang harus disimpan detail, seperti pesanan dan pembayaran, dari informasi yang hanya perlu dilihat sekilas.",
              "Banyak bisnis menyimpan terlalu banyak salinan dari data yang sama. Mengurangi duplikasi sering lebih membantu daripada menambah fitur baru.",
            ],
          },
          {
            heading: "Satu tempat untuk data yang sama",
            paragraphs: [
              "Pilih satu sumber data utama untuk setiap kebutuhan. Jika data penjualan sudah dicatat di satu tempat, jangan membuat catatan lain yang harus diperbarui terpisah.",
            ],
            list: [
              "Tentukan satu tempat untuk data pesanan dan pelanggan.",
              "Gunakan nama kolom yang sama di seluruh catatan.",
              "Simpan dokumen penting di lokasi yang mudah ditemukan tim.",
            ],
          },
          {
            heading: "Otomatisasi hanya untuk pekerjaan yang benar-benar berulang",
            paragraphs: [
              "Otomatisasi paling berguna untuk tugas yang sama dilakukan terus-menerus, misalnya membuat ringkasan harian atau mengirim notifikasi status.",
              "Jika alurnya belum jelas, otomatisasi justru mempercepat kesalahan. Rapikan prosesnya lebih dulu, lalu tambahkan otomasi yang memang dibutuhkan.",
            ],
          },
          {
            heading: "Kesimpulan",
            paragraphs: [
              "Administrasi yang sederhana membantu pemilik bisnis kembali fokus pada pelanggan dan produk. SOLVORA memulai dari pekerjaan yang paling sering diulang, lalu mencari solusi terkecil yang bisa menguranginya.",
            ],
          },
        ],
      },
      {
        slug: "apakah-semua-bisnis-perlu-aplikasi",
        title: "Apakah Semua Bisnis Benar-Benar Membutuhkan Aplikasi?",
        category: "Digital Transformation",
        excerpt:
          "Tidak semua masalah bisnis perlu aplikasi. Kami bahas cara memetakan kebutuhan lebih dulu agar teknologi benar-benar menyederhanakan kerja.",
        introduction: [
          "Jawaban singkatnya: tidak. Aplikasi membantu ketika masalah yang dihadapi memang bisa diselesaikan lebih baik dengan sistem, bukan karena teknologi tersebut terlihat modern.",
          "Bisnis sering dihadapkan pada pilihan alat sebelum sempat bertanya apa yang sebenarnya ingin dibenahi. Kebiasaan ini yang ingin kami ubah.",
        ],
        visual: "strategy",
        relatedSlugs: ["spreadsheet-atau-aplikasi-custom", "kapan-umkm-perlu-website"],
        seoTitle: "Apakah Semua Bisnis Perlu Aplikasi? | SOLVORA",
        seoDescription:
          "Teknologi harus mengikuti kebutuhan bisnis. Pelajari cara memetakan masalah dan memilih solusi yang seukuran kondisi bisnis Anda.",
        status: "published",
        content: [
          {
            heading: "Aplikasi adalah alat, bukan tujuan",
            paragraphs: [
              "Aplikasi bisa merapikan data, mempercepat ringkasan, dan menyatukan alur kerja. Namun, aplikasi tidak memperbaiki proses yang belum dipahami dengan jelas.",
              "Sebelum memilih alat, pastikan Anda bisa menjelaskan masalahnya dalam satu kalimat sederhana: apa yang sering terlewat, berulang, atau sulit dilihat.",
            ],
          },
          {
            heading: "Mulai dari masalah yang dirasakan",
            paragraphs: [
              "Pemilik bisnis biasanya sudah tahu bagian mana yang menyulitkan. Pertanyaannya adalah apakah masalah itu bisa diselesaikan dengan kebiasaan baru, pencatatan yang lebih rapi, atau benar-benar membutuhkan sistem.",
              "Pendekatan ini membuat keputusan teknologi lebih tenang dan lebih mudah dievaluasi kemudian.",
            ],
          },
          {
            heading: "Pilih solusi seukuran kebutuhan",
            paragraphs: [
              "Solusi bisa berupa spreadsheet terstruktur, dashboard sederhana, otomasi ringan, website, atau sistem khusus. Tidak ada satu jawaban untuk semua bisnis.",
            ],
            list: [
              "Pencatatan masih sederhana: rapikan format dan alurnya dulu.",
              "Ringkasan sering dibuat ulang: pertimbangkan dashboard.",
              "Pekerjaan administratif berulang: pertimbangkan otomasi.",
              "Alur kerja khusus dan saling terhubung: pertimbangkan sistem khusus.",
            ],
          },
          {
            heading: "Kesimpulan",
            paragraphs: [
              "Bisnis tidak membutuhkan aplikasi hanya karena aplikasi tersedia. SOLVORA meyakini solusi terbaik adalah solusi yang menyederhanakan pekerjaan hari ini dan bisa dikembangkan saat kebutuhan berubah.",
            ],
          },
        ],
      },
    ] as InsightArticle[],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Pertanyaan yang Sering Diajukan.",
    titleAccent: "Sering Diajukan",
    description: "Jawaban jujur tentang layanan, proses, dan cara memulai kerja sama.",
    items: [
      {
        question: "Apakah SOLVORA hanya melayani pembuatan website?",
        answer:
          "Tidak. Selain website, SOLVORA membantu sistem manajemen bisnis, otomatisasi proses, dan pengembangan sistem khusus sesuai kebutuhan.",
      },
      {
        question: "Apakah SOLVORA dapat membantu membuat sistem pengelolaan bisnis?",
        answer:
          "Ya. Kami dapat membantu merancang sistem untuk pesanan, stok, pelaporan, dan operasional. Pendekatannya ditentukan setelah kebutuhan dan alur kerja bisnis dipahami.",
      },
      {
        question: "Bagaimana jika bisnis saya belum tahu solusi digital yang dibutuhkan?",
        answer:
          "Itu hal yang wajar. Kami akan membantu mengidentifikasi masalah terlebih dahulu, lalu mendiskusikan pilihan solusi yang paling relevan — termasuk solusi sederhana bila itu yang paling tepat.",
      },
      {
        question: "Apakah SOLVORA menerima proyek custom?",
        answer:
          "Ya. Sistem khusus dirancang berdasarkan proses kerja bisnis. Ruang lingkup, fitur, dan estimasi dibahas saat konsultasi.",
      },
      {
        question: "Berapa lama proses pengerjaan proyek?",
        answer:
          "Waktu pengerjaan bergantung pada kompleksitas dan ruang lingkup. Estimasi diberikan setelah kebutuhan Anda dikaji.",
      },
      {
        question: "Apakah biaya layanan dapat disesuaikan dengan kebutuhan?",
        answer:
          "Biaya mengikuti ruang lingkup yang disepakati. Kami tidak menetapkan harga tetap untuk layanan custom sebelum kebutuhan didiskusikan.",
      },
      {
        question: "Apakah tersedia layanan maintenance dan support?",
        answer:
          "Dukungan setelah peluncuran mengikuti kesepakatan layanan. Opsi dan cakupannya dapat ditanyakan saat konsultasi.",
      },
      {
        question: "Bagaimana proses memulai kerja sama dengan SOLVORA?",
        answer:
          "Hubungi kami melalui WhatsApp atau isi form konsultasi. Ceritakan kondisi bisnis Anda, lalu kami akan mendiskusikan langkah berikutnya bersama.",
      },
    ],
  },

  contactSection: {
    eyebrow: "KONTAK & KONSULTASI",
    title: "Siap Membuat Bisnis Anda Bekerja Lebih Terstruktur?",
    titleAccent: "Lebih Terstruktur",
    description:
      "Ceritakan tantangan bisnis Anda. Mari temukan solusi digital yang tepat untuk membantu bisnis Anda berkembang.",
    whatsappCta: "Konsultasi via WhatsApp",
    secondaryCta: "Isi Form Konsultasi",
    whatsappMessage:
      "Halo SOLVORA, saya ingin berkonsultasi tentang tantangan yang sedang dihadapi bisnis saya. Boleh saya ceritakan?",
    formTitle: "Ceritakan Kebutuhan Bisnis Anda",
    formDescription:
      "Form ini tidak mengirim data ke server. Isian Anda dirangkum menjadi pesan WhatsApp agar bisa dikirim langsung.",
    submitLabel: "Kirim Konsultasi",
  },

  consultation: {
    needOptions: [
      "Belum yakin / ingin diskusi",
      "Pengelolaan pesanan dan pelanggan",
      "Pengelolaan stok dan inventaris",
      "Monitoring operasional bisnis",
      "Otomatisasi pekerjaan berulang",
      "Website dan kehadiran digital",
      "Sistem khusus sesuai kebutuhan bisnis",
    ],
    note: "Boleh pilih 'Belum yakin' — konsultasi bisa dimulai dari masalahnya dulu.",
  },

  footer: {
    description:
      "Partner solusi digital untuk UMKM dan bisnis yang sedang berkembang. Kami bantu menyederhanakan operasional, administrasi, dan alur kerja lewat teknologi yang sesuai kebutuhan.",
    socialNote: "Ikuti wawasan dan pembaruan SOLVORA.",
  },
} as const;

/** New SOLVORA content wins; legacy keys stay available for untouched components. */
export const siteConfig = { ...legacy, ...solvora };

export const whatsappConfigured = siteConfig.contact.whatsappNumber.trim().length > 0;

/** Hanya artikel berstatus published yang tampil di listing, detail, dan sitemap. */
export const publishedInsights: InsightArticle[] = siteConfig.insights.articles.filter(
  (article) => article.status === "published",
);

export function getPublishedInsight(slug: string): InsightArticle | undefined {
  return publishedInsights.find((article) => article.slug === slug);
}
