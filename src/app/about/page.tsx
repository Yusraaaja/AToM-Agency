import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { EditorialTitle } from "@/components/EditorialTitle";
import { CheckIcon } from "@/components/icons";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "About — Partner Solusi Digital Bisnis",
  description:
    "SOLVORA membantu UMKM dan bisnis yang sedang berkembang menyelesaikan masalah operasional, administrasi, dan alur kerja melalui solusi digital yang praktis dan terukur.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Partner Solusi Digital Bisnis",
    description:
      "SOLVORA memahami masalah bisnis lebih dulu, lalu menentukan solusi teknologi yang paling sesuai.",
  },
};

export default function AboutPage() {
  const { brand } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="About SOLVORA"
        title="Kami Memahami Bisnis Anda Sebelum Menawarkan Teknologi."
        description={brand.positioning}
      />

      <section className="border-b border-line/70 bg-ink py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Prinsip kami
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.045em] text-copy sm:text-4xl">
              <EditorialTitle title={brand.philosophy} accent="Problem First" />
            </h2>
            <p className="mt-6 text-base leading-relaxed text-paper/65">
              {brand.essence} — itulah alasan kami tidak memulai dari daftar teknologi. Kami mulai dari pertanyaan: apa yang sebenarnya ingin disederhanakan bisnis Anda?
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-ink-soft p-6 sm:p-8">
            <ul className="space-y-5">
              {brand.principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-sm leading-relaxed text-paper/75">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/50 text-accent">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="surface-light border-b border-ink/10 py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-surface">
              Contoh pendekatan
            </p>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.045em] text-ink sm:text-4xl">
              Solusi mengikuti kebutuhan, bukan sebaliknya.
            </h2>
          </div>
          <ul className="divide-y divide-ink/10">
            {brand.approachExamples.map((item) => (
              <li key={item.need} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <span className="text-sm text-ink/70">{item.need}</span>
                <span className="rounded-full border border-surface/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-surface">
                  {item.solution}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line/70 bg-ink py-20 sm:py-24">
        <div className="container-page max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            Siapa kami bantu
          </p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-[-0.045em] text-copy sm:text-4xl">
            UMKM dan bisnis yang sedang berkembang.
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {brand.audience.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-paper/70">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABand context="about_cta" />
    </>
  );
}
