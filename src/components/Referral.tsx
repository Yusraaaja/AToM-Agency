import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons";

export function Referral() {
  const { referral } = siteConfig;

  return (
    <section id="referral" className="scroll-mt-24 border-t border-line/70 bg-ink py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-center">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {referral.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-copy sm:text-4xl">
              {referral.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper/60">
              {referral.description}
            </p>
            <ul className="mt-6 grid gap-2 sm:grid-cols-3">
              {referral.points.map((point) => (
                <li key={point} className="flex gap-2 text-xs leading-relaxed text-paper/60">
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <WhatsAppLink
            message={referral.whatsappMessage}
            context="referral"
            eventName="referral_inquiry"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-accent/50 px-5 py-3.5 text-sm font-bold text-accent transition-colors hover:bg-accent hover:text-ink lg:w-auto lg:justify-self-end"
          >
            {referral.cta}
            <ArrowUpRightIcon className="h-4 w-4" />
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
