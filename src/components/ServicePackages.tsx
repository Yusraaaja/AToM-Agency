import { siteConfig } from "@/config/site";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon, CheckIcon } from "@/components/icons";

export function ServicePackages() {
  const { servicePackages, umkmOffer } = siteConfig;

  function resolvePrice(
    price: string | null,
    priceRef: "umkmOffer.price" | undefined,
  ): string | null {
    if (price) return price;
    if (priceRef === "umkmOffer.price") return umkmOffer.price;
    return null;
  }

  return (
    <Section
      id="paket"
      eyebrow={servicePackages.eyebrow}
      title={
        <EditorialTitle
          title={servicePackages.title}
          accent={servicePackages.titleAccent}
        />
      }
      description={servicePackages.description}
    >
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {servicePackages.items.map((item, index) => {
          const price = resolvePrice(item.price, item.priceRef);
          const ctaClass =
            "mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper";

          return (
            <Reveal key={item.id} delay={index * 80}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-ink-soft p-6 sm:p-7">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  0{index + 1} / {item.name}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-copy">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-paper/50">{item.audience}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-paper/60">
                  {item.description}
                </p>

                <div className="mt-6 border-t border-line pt-6">
                  {price ? (
                    <>
                      <p className="font-display text-4xl font-bold tracking-tight text-copy">
                        {price}
                      </p>
                      {item.priceNote ? (
                        <p className="mt-2 text-xs leading-relaxed text-paper/50">
                          {item.priceNote}
                        </p>
                      ) : null}
                    </>
                  ) : (
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      Harga dikonsultasikan
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-wide text-paper/45">
                    Termasuk
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {item.includes.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-sm text-paper/75">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-line bg-ink p-4">
                  <p className="font-mono text-[10px] uppercase tracking-wide text-paper/45">
                    Batasan layanan
                  </p>
                  <ul className="mt-3 space-y-2">
                    {item.limitations.map((limit) => (
                      <li key={limit} className="text-xs leading-relaxed text-paper/55">
                        — {limit}
                      </li>
                    ))}
                  </ul>
                </div>

                {item.whatsappMessage ? (
                  <WhatsAppLink
                    message={item.whatsappMessage}
                    context={item.id}
                    eventName="pricing_plan_select"
                    className={ctaClass}
                  >
                    {item.ctaLabel}
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </WhatsAppLink>
                ) : (
                  <TrackedLink
                    href="#kontak"
                    eventName="pricing_plan_select"
                    context={item.id}
                    className={ctaClass}
                  >
                    {item.ctaLabel}
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </TrackedLink>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
