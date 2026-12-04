import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/PageHero";
import { PortfolioVisual } from "@/components/PortfolioVisual";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { CTABand } from "@/components/CTABand";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@/components/icons";

export function generateStaticParams() {
  return siteConfig.caseStudies.items.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = siteConfig.caseStudies.items.find((entry) => entry.id === slug);
  if (!item) return { title: "Proyek tidak ditemukan" };

  return {
    title: `${item.name} — Studi Kasus`,
    description: item.summary,
    alternates: { canonical: `/portfolio/${item.id}` },
    openGraph: {
      title: `${item.name} — Studi Kasus`,
      description: item.summary,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = siteConfig.caseStudies.items.find((entry) => entry.id === slug);
  if (!item) notFound();

  const blocks = [
    ["Problem", item.problem],
    ["Approach", item.approach],
    ["Solution", item.solution],
    ["Implementation", item.implementation],
  ] as const;

  return (
    <>
      <PageHero
        eyebrow={`${item.category} · ${item.status}`}
        title={item.name}
        description={item.summary}
      >
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-paper"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Kembali ke portfolio
        </Link>
      </PageHero>

      <section className="border-b border-line/70 bg-ink py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-ink-soft p-4 sm:p-6">
            <PortfolioVisual variant={item.visual} name={item.name} />
          </div>

          <div>
            <dl className="space-y-8">
              {blocks.map(([label, value], index) => (
                <div key={label} className="border-b border-line pb-7 last:border-b-0">
                  <dt className="flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                    <span className="text-paper/35">{String(index + 1).padStart(2, "0")}</span>
                    {label}
                  </dt>
                  <dd className="mt-3 text-base leading-relaxed text-paper/70">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 rounded-2xl border border-line bg-ink-soft p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                Fitur utama
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.features.map((feature) => (
                  <li key={feature} className="rounded-full border border-line px-3 py-1.5 text-xs text-paper/70">
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-wide text-paper/45">
                Teknologi: {item.technologies.length > 0 ? item.technologies.join(" · ") : "belum dicantumkan sampai dapat diverifikasi"}
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-wide text-paper/45">
                Status proyek: {item.status}
              </p>
            </div>

            {item.demoUrl ? (
              <a
                href={item.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 mr-3 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                {item.demoLabel ?? "Lihat Project"}
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            ) : null}

            <WhatsAppLink
              message={item.discussionMessage}
              context={`case_study:${item.id}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-bold text-copy transition-colors hover:border-accent hover:text-accent"
            >
              Diskusikan Solusi Serupa
              <ArrowUpRightIcon className="h-4 w-4" />
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <CTABand
        title="Setiap Bisnis Punya Kebutuhan Berbeda"
        description="Kami tidak menjanjikan solusi yang sama untuk semua. Ceritakan proses kerja Anda, lalu kami tentukan pendekatan yang paling sesuai."
        ctaLabel="Diskusikan Kebutuhan Bisnis Anda"
        context={`case_study_cta:${item.id}`}
      />
    </>
  );
}
