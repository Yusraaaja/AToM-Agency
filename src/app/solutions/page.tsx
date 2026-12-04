import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Services } from "@/components/Services";
import { WorkProcess } from "@/components/WorkProcess";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Solutions — Solusi Digital untuk Bisnis",
  description:
    "Business Management Solutions, Business Process Automation, Digital Presence & Sales Solutions, dan Custom Business Systems dari SOLVORA.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "Solutions — Solusi Digital untuk Bisnis",
    description:
      "Business Management Solutions, Business Process Automation, Digital Presence & Sales Solutions, dan Custom Business Systems dari SOLVORA.",
  },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Teknologi yang Menyesuaikan Kebutuhan Bisnis."
        description={siteConfig.solutions.description}
      />
      <Services />
      <WorkProcess />
      <CTABand
        title="Temukan Solusi yang Tepat"
        description="Kami mulai dari masalah bisnis Anda, bukan dari daftar teknologi. Diskusikan kebutuhan Anda bersama SOLVORA."
        ctaLabel="Konsultasikan Bisnis Anda"
        context="solutions_cta"
      />
    </>
  );
}
