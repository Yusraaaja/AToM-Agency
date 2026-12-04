import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { InsightsSection } from "@/components/InsightsSection";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Insights — Belajar Bisnis & Teknologi",
  description:
    "Ruang belajar SOLVORA untuk UMKM dan bisnis berkembang: manajemen bisnis, transformasi digital, otomasi, dan kehadiran digital.",
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Insights — Belajar Bisnis & Teknologi",
    description:
      "Ruang belajar SOLVORA untuk UMKM dan bisnis berkembang: manajemen bisnis, transformasi digital, otomasi, dan kehadiran digital.",
  },
};

export default function InsightsPage() {
  const { insights } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow={insights.eyebrow}
        title={insights.title}
        description={insights.description}
      />
      <InsightsSection showHeader={false} />
      <CTABand
        title="Punya Pertanyaan yang Ingin Didiskusikan?"
        description="Belum menemukan artikel yang Anda cari? Ceritakan tantangan bisnis Anda langsung kepada kami."
        ctaLabel="Diskusikan Kebutuhan Bisnis Anda"
        context="insights_cta"
      />
    </>
  );
}
