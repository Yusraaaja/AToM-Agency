import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { InsightsSection } from "@/components/InsightsSection";
import { CTABand } from "@/components/CTABand";

const description =
  "Wawasan praktis tentang pengelolaan bisnis, website, sistem informasi, dan otomatisasi untuk membantu UMKM bekerja lebih terstruktur.";

export const metadata: Metadata = {
  title: { absolute: "Business Insights | SOLVORA" },
  description,
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Business Insights | SOLVORA",
    description,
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
