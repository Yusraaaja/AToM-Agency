import Link from "next/link";
import { siteConfig, publishedInsights, type InsightArticle } from "@/config/site";
import { EditorialTitle } from "@/components/EditorialTitle";
import { InsightCover } from "@/components/InsightCover";
import { ArrowRightIcon } from "@/components/icons";

function ArticleCard({
  article,
  index,
  featured = false,
}: {
  article: InsightArticle;
  index: number;
  featured?: boolean;
}) {
  return (
    <article
      className={`group min-w-0 rounded-2xl border border-line bg-ink-soft transition-colors hover:border-accent/50 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <Link
        href={`/insights/${article.slug}`}
        aria-label={`Baca artikel: ${article.title}`}
        className="flex h-full flex-col p-4 sm:p-5"
      >
        <InsightCover variant={article.visual} featured={featured} />

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-accent">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-wide text-paper/60">
            {article.category}
          </span>
        </div>

        <h3
          className={`mt-4 font-display font-bold leading-snug tracking-tight text-copy ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}
        >
          {article.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-paper/60">{article.excerpt}</p>

        <span className="mt-5 inline-flex items-center gap-1.5 self-start border-t border-line pt-4 text-sm font-bold text-accent transition-colors group-hover:text-paper">
          Baca artikel
          <ArrowRightIcon className="h-4 w-4" />
        </span>
      </Link>
    </article>
  );
}

export function InsightsSection({ showHeader = true }: { showHeader?: boolean }) {
  const { insights } = siteConfig;
  const [first, ...rest] = publishedInsights;

  return (
    <section id="insights" className="scroll-mt-24 border-t border-line/70 bg-ink py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        {showHeader ? (
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {insights.eyebrow}
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.05em] text-copy sm:text-5xl lg:text-[3.25rem]">
              <EditorialTitle title={insights.title} accent={insights.titleAccent} />
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
              {insights.description}
            </p>
          </div>
        ) : null}

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {first ? <ArticleCard article={first} index={0} featured /> : null}
          {rest.map((article, index) => (
            <ArticleCard key={article.slug} article={article} index={index + 1} />
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-line bg-ink-soft">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[32px] border-accent/5" aria-hidden="true" />
          <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14 lg:p-12">
            <div>
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                {insights.emptyState.eyebrow}
              </p>
              <h3 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.045em] text-copy sm:text-4xl">
                <EditorialTitle title={insights.emptyState.title} accent="Masalah" />
              </h3>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-paper/65 sm:text-base">
                {insights.emptyState.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-line bg-ink p-6 sm:p-8">
              <h4 className="font-display text-2xl font-bold tracking-tight text-copy">
                {insights.emptyState.cta.headline}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-paper/60">
                {insights.emptyState.cta.description}
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                {insights.emptyState.cta.label}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/45">
            Kategori
          </span>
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
