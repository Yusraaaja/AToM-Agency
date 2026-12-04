import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — Konsultasi Solusi Bisnis",
  description:
    "Ceritakan tantangan bisnis Anda. SOLVORA membantu mengidentifikasi solusi digital yang paling relevan untuk kebutuhan Anda.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Konsultasi Solusi Bisnis",
    description:
      "Ceritakan tantangan bisnis Anda. SOLVORA membantu mengidentifikasi solusi digital yang paling relevan untuk kebutuhan Anda.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.contactSection.eyebrow}
        title={siteConfig.contactSection.title}
        description={siteConfig.contactSection.description}
      />
      <Contact />
    </>
  );
}
