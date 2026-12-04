import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/Section";
import { EditorialTitle } from "@/components/EditorialTitle";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon } from "@/components/icons";

export function BusinessNeedsSection() {
  const { businessNeeds } = siteConfig;

  return (
    <Section
      id="kebutuhan"
      eyebrow={businessNeeds.eyebrow}
      title={<EditorialTitle title={businessNeeds.title} accent={businessNeeds.titleAccent} />}
      description={businessNeeds.description}
    >
      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {businessNeeds.items.map((item, index) => (
          <article key={item.id} className="group bg-ink-soft p-6 transition-colors hover:bg-surface/25">
            <div className="flex items-start justify-between gap-4">
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-line transition-colors group-hover:bg-accent" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-copy">
              {item.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/60">{item.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href={`/contact?need=${item.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-paper"
              >
                {businessNeeds.ctaLabel}
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
              <WhatsAppLink
                message={item.whatsappMessage}
                context={`need:${item.id}`}
                className="font-mono text-[10px] uppercase tracking-wide text-paper/45 transition-colors hover:text-accent"
              >
                WhatsApp
              </WhatsAppLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
