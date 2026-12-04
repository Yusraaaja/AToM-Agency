import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/Section";
import { EditorialTitle } from "@/components/EditorialTitle";
import { ServiceIcon, ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";

export function Services() {
  const { solutions } = siteConfig;

  return (
    <Section
      id="solutions"
      eyebrow={solutions.eyebrow}
      title={
        <EditorialTitle title={solutions.title} accent={solutions.titleAccent} />
      }
      description={solutions.description}
      animate={false}
    >
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {solutions.items.map((item, index) => {
          const featured = index === 0;

          return (
            <article
              key={item.id}
              id={item.id}
              className={`group relative flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line bg-ink-soft transition-colors hover:border-accent/60 ${
                featured
                  ? "p-6 sm:p-7 lg:col-span-2 lg:flex-row lg:gap-10 lg:p-9"
                  : "p-6 sm:p-7"
              }`}
            >
              {featured ? (
                <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[28px] border-accent/5" aria-hidden="true" />
              ) : null}

              <div className={featured ? "relative lg:max-w-sm" : "relative"}>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface/50 text-accent">
                    <ServiceIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-paper/30">
                    {item.number}
                  </span>
                </div>

                <h3
                  className={`mt-6 font-display font-bold leading-tight tracking-[-0.035em] text-copy ${
                    featured ? "text-2xl sm:text-3xl lg:text-[2rem]" : "text-2xl"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">{item.description}</p>

                <Link
                  href={`/solutions#${item.id}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-paper"
                >
                  {solutions.ctaLabel}
                  <ArrowUpRightIcon className="h-4 w-4" />
                </Link>
              </div>

              <div
                className={`relative mt-6 border-t border-line pt-5 ${
                  featured ? "lg:mt-0 lg:flex-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" : ""
                }`}
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Contoh solusi
                </p>
                <ul
                  className={`mt-4 grid gap-2.5 ${
                    featured ? "sm:grid-cols-2" : "sm:grid-cols-1"
                  }`}
                >
                  {item.examples.map((example) => (
                    <li key={example} className="flex items-start gap-2 text-sm leading-relaxed text-paper/70">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-surface/20 p-6">
        <p className="max-w-xl text-sm leading-relaxed text-paper/65">
          Tidak ada solusi yang dipaksakan. Kami mulai dari masalah Anda, lalu menentukan pendekatan yang paling sesuai dengan skala bisnis.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-3 text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-ink"
        >
          Temukan Solusi yang Tepat
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
