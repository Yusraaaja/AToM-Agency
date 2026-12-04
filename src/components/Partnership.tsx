import { siteConfig } from "@/config/site";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons";

export function Partnership() {
  const { partnership } = siteConfig;

  return (
    <Section
      id="partnership"
      eyebrow={partnership.eyebrow}
      title={
        <EditorialTitle title={partnership.title} accent={partnership.titleAccent} />
      }
      description={partnership.description}
    >
      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-ink-soft p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Partner yang dapat bergabung
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {partnership.audience.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-ink px-3 py-1.5 text-xs text-paper/75"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Bentuk kerja sama
              </p>
              <ul className="mt-4 space-y-3">
                {partnership.collaboration.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-paper/70">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
            <div>
              <p className="font-display text-2xl font-bold text-copy">
                Kolaborasi dibahas dulu, baru disepakati.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-paper/65">
                {partnership.note}
              </p>
            </div>
            <WhatsAppLink
              message={partnership.whatsappMessage}
              context="partnership"
              eventName="partnership_inquiry"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              {partnership.cta}
              <ArrowUpRightIcon className="h-4 w-4" />
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
