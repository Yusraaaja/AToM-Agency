import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/Section";
import { EditorialTitle } from "@/components/EditorialTitle";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { CheckIcon, ArrowUpRightIcon } from "@/components/icons";

export function PricingSection() {
  const { pricing } = siteConfig;

  return (
    <Section
      id="pricing"
      eyebrow={pricing.eyebrow}
      title={<EditorialTitle title={pricing.title} accent={pricing.titleAccent} />}
      description={pricing.description}
      tone="light"
    >
      <div className="mt-12 overflow-hidden rounded-3xl border border-ink/10 bg-white/70">
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 lg:p-12">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-surface">
              Paket awal
            </p>
            <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
              {pricing.packageName}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
              {pricing.descriptionPackage}
            </p>
            <p className="mt-8 font-display text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              {pricing.price}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink/55">{pricing.priceNote}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-paper transition-colors hover:bg-surface"
              >
                {pricing.ctaLabel}
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
              <WhatsAppLink
                message={pricing.whatsappMessage}
                context="pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-surface hover:text-surface"
              >
                Tanya via WhatsApp
              </WhatsAppLink>
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-paper p-6 sm:p-7">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-surface">
              Contoh cakupan
            </p>
            <ul className="mt-6 space-y-4">
              {pricing.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/75">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-ink/10 pt-5 font-mono text-[10px] leading-relaxed text-ink/55">
              CATATAN: {pricing.note}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
