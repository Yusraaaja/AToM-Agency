import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SolvoraVisual } from "@/components/SolvoraVisual";
import { EditorialTitle } from "@/components/EditorialTitle";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";

export function Hero() {
  const { hero, brand } = siteConfig;

  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden border-b border-line/70 bg-ink pb-24 pt-16 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      <div
        className="grid-backdrop pointer-events-none absolute inset-x-0 top-0 h-[620px] opacity-60"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div className="relative z-10">
            <p className="mb-7 inline-flex items-center gap-3 rounded-full border border-line bg-ink-soft px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              <Image
                src={siteConfig.brand.logo.icon}
                alt=""
                width={16}
                height={16}
                priority
                className="h-4 w-4 object-contain"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </p>

            <h1 className="font-display font-bold tracking-[-0.055em] text-copy">
              <span className="block text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98]">
                Teknologi yang
              </span>
              <span className="mt-1 block text-[clamp(2.4rem,5.6vw,4.75rem)] leading-[1]">
                <EditorialTitle title={hero.headlineAccent} accent={hero.headlineAccent} />
              </span>
              <span className="block text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98]">
                Kebutuhan Bisnis Anda.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/65 sm:text-lg">
              {hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
              >
                {hero.primaryCta}
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-bold text-copy transition-colors hover:border-accent hover:text-accent"
              >
                {hero.secondaryCta}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-paper/60">
              {hero.capabilities.map((item, index) => (
                <li key={item} className="flex items-center gap-2.5">
                  {index > 0 ? <span className="text-accent">/</span> : null}
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-sm font-semibold text-paper/50">
              {brand.tagline}
            </p>
          </div>

          <div className="relative">
            <SolvoraVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
