import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line/70 bg-ink pb-14 pt-16 sm:pb-16 sm:pt-20">
      <div
        className="grid-backdrop pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-50"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.05em] text-copy sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
