import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublishedInsight,
  publishedInsights,
  siteConfig,
} from "@/config/site";
import { InsightCover } from "@/components/InsightCover";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  InstagramIcon,
} from "@/components/icons";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedInsights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedInsight(slug);

  if (!article) return { title: "Artikel tidak ditemukan | SOLVORA" };

  return {
    title: { absolute: article.seoTitle },
    description: article.seoDescription,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seoTitle,
      description: article.seoDescription,
      url: `/insights/${article.slug}`,
      siteName: siteConfig.brand.name,
      locale: "id_ID",
    },
    robots: { index: true, follow: true },
  };
}

export default async function InsightArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getPublishedInsight(slug);
  if (!article) notFound();

  const { insights } = siteConfig;
  const instagramUrl = article.instagramUrl || insights.instagramUrl;
  const related = article.relatedSlugs
    .map((relatedSlug) => getPublishedInsight(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    mainEntityOfPage: `${siteConfig.siteUrl.replace(/\/$/, "")}/insights/${article.slug}`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: siteConfig.siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="border-b border-line/70 bg-ink pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="container-page">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
              <li><Link href="/" className="hover:text-accent">Home</Link></li>
              <li aria-hidden="true" className="text-paper/25">/</li>
              <li><Link href="/insights" className="hover:text-accent">Insights</Link></li>
              <li aria-hidden="true" className="text-paper/25">/</li>
              <li className="text-accent" aria-current="page">{article.title}</li>
            </ol>
          </nav>

          <header className="mt-10 max-w-3xl">
            <span className="inline-flex rounded-full border border-accent/40 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
              {article.category}
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-[-0.05em] text-copy sm:text-5xl lg:text-[3.4rem]">
              {article.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{article.excerpt}</p>
          </header>

          <div className="mt-12 max-w-3xl">
            <InsightCover variant={article.visual} featured />
          </div>
        </div>
      </article>

      <div className="border-b border-line/70 bg-ink py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
          <div className="space-y-5 text-base leading-[1.8] text-paper/75 sm:text-lg">
            {article.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 space-y-12">
            {article.content.map((block) => (
              <section key={block.heading} className="border-t border-line pt-8">
                <h2 className="font-display text-2xl font-bold leading-snug tracking-[-0.035em] text-copy sm:text-3xl">
                  {block.heading}
                </h2>
                {block.paragraphs?.length ? (
                  <div className="mt-5 space-y-5 text-base leading-[1.8] text-paper/75">
                    {block.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
                {block.list?.length ? (
                  <ul className="mt-6 space-y-3 border-l-2 border-accent/50 pl-5">
                    {block.list.map((item) => (
                      <li key={item} className="text-base leading-relaxed text-paper/70">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-paper"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Kembali ke Insights
            </Link>
          </div>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="border-b border-line/70 bg-ink-soft py-16 sm:py-20">
          <div className="container-page">
            <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Artikel terkait
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.04em] text-copy sm:text-4xl">
              Lanjutkan membaca.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/insights/${item.slug}`}
                  className="group rounded-2xl border border-line bg-ink p-6 transition-colors hover:border-accent/50"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wide text-accent">
                    {item.category}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-copy transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/60">{item.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                    Baca artikel
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-b border-line/70 bg-ink py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Continue exploring on Instagram
            </p>
            <h2 className="font-display text-3xl font-bold leading-snug tracking-[-0.04em] text-copy sm:text-4xl">
              Temukan rangkuman visual dan pembahasan lainnya melalui konten edukasi SOLVORA.
            </h2>
            {!article.instagramUrl ? (
              <p className="mt-5 text-sm leading-relaxed text-paper/55">
                Belum ada tautan carousel khusus untuk topik ini. Tautan di bawah mengarah ke profil resmi SOLVORA.
              </p>
            ) : null}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Lihat konten Instagram SOLVORA terkait topik: ${article.title}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent px-6 py-3.5 text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-ink"
            >
              <InstagramIcon className="h-4 w-4" />
              Lihat di Instagram
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-2xl border border-line bg-ink-soft p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-copy sm:text-3xl">
              Bisnis Anda Menghadapi Tantangan Serupa?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/65">
              Setiap bisnis memiliki kebutuhan yang berbeda. Ceritakan tantangan operasional atau administrasi bisnis Anda agar kami dapat membantu menemukan solusi teknologi yang sesuai.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              Konsultasikan Kebutuhan Bisnis Anda
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
