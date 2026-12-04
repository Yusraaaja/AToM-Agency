import Link from "next/link";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { AbstractShapes } from "@/components/AbstractShapes";
import { EditorialTitle } from "@/components/EditorialTitle";
import { ArrowUpRightIcon, MessageIcon } from "@/components/icons";

interface CTABandProps {
  title?: string;
  description?: string;
  ctaLabel?: string;
  context: string;
}

/** CTA penutup yang konsisten di akhir halaman. */
export function CTABand({
  title = siteConfig.contactSection.title,
  description = siteConfig.contactSection.description,
  ctaLabel = "Konsultasikan Kebutuhan Anda",
  context,
}: CTABandProps) {
  return (
    <section className="relative scroll-mt-24 overflow-hidden border-t border-line/70 bg-ink-soft py-16 sm:py-20">
      <AbstractShapes variant="cta" />
      <div className="container-page relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Konsultasi
          </p>
          <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.045em] text-copy sm:text-4xl">
            <EditorialTitle title={title} accent={siteConfig.contactSection.titleAccent} />
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/60">
            {description}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
          >
            {ctaLabel}
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
          <WhatsAppLink
            message={siteConfig.contactSection.whatsappMessage}
            context={context}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-bold text-copy transition-colors hover:border-accent hover:text-accent"
          >
            <MessageIcon className="h-4 w-4" />
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
