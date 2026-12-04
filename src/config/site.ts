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

export type InsightArticle = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  body?: string;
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
      "Temukan ide, panduan, dan perspektif praktis untuk membantu bisnis Anda bekerja lebih terstruktur.",
    emptyState: {
      title: "Belum ada artikel yang dipublikasikan.",
      description:
        "Kami sedang menyiapkan tulisan yang benar-benar berguna untuk pemilik bisnis. Sementara itu, ceritakan tantangan Anda — kami bisa mendiskusikannya langsung.",
      ctaLabel: "Diskusikan Kebutuhan Bisnis",
    },
    categories: [
      "Business Management",
      "Digital Transformation",
      "Business Automation",
      "Website & Digital Presence",
      "Operational Efficiency",
    ],
    topics: [
      "Kapan UMKM Membutuhkan Website?",
      "Mengapa Pencatatan Pesanan Perlu Terstruktur?",
      "Spreadsheet atau Aplikasi Custom: Mana yang Lebih Tepat?",
      "Tanda Bisnis Membutuhkan Sistem Inventory",
      "Cara Menyederhanakan Administrasi UMKM",
      "Apakah Semua Bisnis Membutuhkan Aplikasi?",
    ],
    /** Kosong sampai artikel nyata tersedia. Tidak ada tanggal/artikel fiktif. */
    articles: [] as InsightArticle[],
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
