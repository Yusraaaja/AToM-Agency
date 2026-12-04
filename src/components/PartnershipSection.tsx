import { siteConfig } from "@/config/site";
import { Section } from "@/components/Section";
import { EditorialTitle } from "@/components/EditorialTitle";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon } from "@/components/icons";

export function PartnershipSection() {
  const { partnership } = siteConfig;

  return (
    <Section
      id="partnership"
      eyebrow={partnership.eyebrow}
      title={<EditorialTitle title={partnership.title} accent={partnership.titleAccent} />}
      description={partnership.description}
      tone="light"
    >
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {partnership.types.map((type, index) => (
          <article
            key={type.name}
            className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-white/70 p-6 transition-colors hover:border-surface/40 sm:p-8"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border-[18px] border-accent/15" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-paper">
                <ArrowUpRightIcon className="h-4 w-4" />
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-surface">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-ink">
              {type.name}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/65">{type.description}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-8">
        <WhatsAppLink
          message={partnership.whatsappMessage}
          context="partnership"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-surface"
        >
          {partnership.ctaLabel}
          <ArrowUpRightIcon className="h-4 w-4" />
        </WhatsAppLink>
        <p className="max-w-xl font-mono text-[10px] leading-relaxed text-ink/55">
          CATATAN: {partnership.note}
        </p>
      </div>
    </Section>
  );
}
