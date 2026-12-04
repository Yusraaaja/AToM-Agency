import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
  /** Nonaktifkan reveal untuk konten yang sudah dikelola animasinya sendiri. */
  animate?: boolean;
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  tone = "dark",
  animate = true,
}: SectionProps) {
  const light = tone === "light";

  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 sm:py-24 lg:py-28 ${
        light ? "surface-light border-t border-ink/10" : "border-t border-line/70 bg-ink"
      } ${className}`}
    >
      <div className="container-page">
        <Reveal>
          <div className="max-w-3xl">
            <p
              className={`mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
                light ? "text-surface" : "text-accent"
              }`}
            >
              <span
                className={`h-px w-6 ${light ? "bg-surface" : "bg-accent"}`}
                aria-hidden="true"
              />
              {eyebrow}
            </p>
            <h2
              className={`font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-[3.25rem] ${
                light ? "text-ink" : "text-copy"
              }`}
            >
              {title}
            </h2>
            {description ? (
              <p
                className={`mt-5 text-base leading-relaxed sm:text-lg ${
                  light ? "text-ink/70" : "text-muted"
                }`}
              >
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>
        {animate ? <Reveal delay={80}>{children}</Reveal> : children}
      </div>
    </section>
  );
}
