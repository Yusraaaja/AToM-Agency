import { siteConfig } from "@/config/site";
import { Section } from "@/components/Section";
import { CheckIcon } from "@/components/icons";

export function WhyUs() {
  const { whyUs } = siteConfig;

  return (
    <Section
      id="mengapa"
      eyebrow={whyUs.eyebrow}
      title={whyUs.title}
      description={whyUs.description}
    >
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.items.map((item, index) => (
          <article key={item.title} className="bg-ink-soft p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/50 text-accent">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-paper/30">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-copy">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/60">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
