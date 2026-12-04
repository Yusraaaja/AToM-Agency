import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Portfolio } from "@/components/Portfolio";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Portfolio — Studi Kasus Proyek",
  description:
    "Studi kasus proyek SOLVORA: MF SPORT APPAREL, AToM PRiSMA, dan AToM SiNERGi. Disajikan apa adanya beserta status implementasi.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio — Studi Kasus Proyek",
    description:
      "Studi kasus proyek SOLVORA: MF SPORT APPAREL, AToM PRiSMA, dan AToM SiNERGi. Disajikan apa adanya beserta status implementasi.",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.caseStudies.eyebrow}
        title={siteConfig.caseStudies.title}
        description={siteConfig.caseStudies.description}
      />
      <Portfolio showHeader={false} />
      <CTABand
        title="Diskusikan Solusi Serupa"
        description="Setiap bisnis punya proses yang berbeda. Kami bisa membantu menentukan apakah pendekatan serupa relevan untuk Anda."
        ctaLabel="Konsultasikan Bisnis Anda"
        context="portfolio_cta"
      />
    </>
  );
}
