import Link from "next/link";
import { siteConfig } from "@/config/site";
import { EditorialTitle } from "@/components/EditorialTitle";
import { ArrowRightIcon } from "@/components/icons";

export function InsightsSection({ showHeader = true }: { showHeader?: boolean }) {
  const { insights } = siteConfig;

  return (
    <section id="insights" className="scroll-mt-24 border-t border-line/70 bg-ink py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        {showHeader ? (
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {insights.eyebrow}
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.05em] text-copy sm:text-5xl">
              <EditorialTitle title={insights.title} accent={insights.titleAccent} />
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/60">
              {insights.description}
            </p>
          </div>
        ) : null}

        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <div className="rounded-2xl border border-line bg-ink-soft p-6 sm:p-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              topik yang akan dibahas
            </p>
            <ul className="mt-6 divide-y divide-line">
              {insights.topics.map((topic, index) => (
                <li key={topic} className="flex items-start gap-5 py-4">
                  <span className="font-mono text-[11px] text-accent/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed text-paper/75 sm:text-base">{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-dashed border-line bg-surface/15 p-6 sm:p-8">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                status konten
              </p>
              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-copy">
                {insights.emptyState.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/60">
                {insights.emptyState.description}
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 self-start rounded-full border border-accent px-5 py-3 text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-ink"
            >
              {insights.emptyState.ctaLabel}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {insights.categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide text-paper/55"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
