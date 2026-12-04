import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { bodyFont, displayFont, editorialFont } from "@/fonts";
import "./globals.css";

const title = "SOLVORA — Digital Business Solutions";
const description =
  "SOLVORA membantu UMKM dan bisnis yang sedang berkembang menyelesaikan masalah operasional, administrasi, dan alur kerja melalui solusi digital yang praktis, terukur, dan sesuai kebutuhan bisnis.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: title,
    template: "%s | SOLVORA",
  },
  description,
  applicationName: siteConfig.brand.name,
  keywords: [
    "jasa pembuatan sistem informasi",
    "jasa pembuatan website bisnis",
    "sistem manajemen bisnis",
    "business automation",
    "digital solutions for UMKM",
    "custom business application",
    "solusi digital UMKM",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: siteConfig.brand.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#101412",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.brand.name,
  alternateName: siteConfig.brand.fullName,
  description: siteConfig.brand.description,
  url: siteConfig.siteUrl,
  slogan: siteConfig.brand.tagline,
  knowsAbout: [
    "Business Management",
    "Business Process Automation",
    "Digital Presence",
    "Custom Business Systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${bodyFont.variable} ${displayFont.variable} ${editorialFont.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
