import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Brand } from "@/components/Brand";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ArrowUpRightIcon } from "@/components/icons";

export function Footer() {
  const { brand, footer, navigation, solutions, contactSection } = siteConfig;

  return (
    <footer className="border-t border-line bg-ink py-14 sm:py-16 lg:py-20">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-8">
          <div>
            <Brand variant="footer" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">
              {brand.essence}. {footer.description}
            </p>
            <p className="mt-4 font-display text-sm font-semibold text-accent">
              {brand.tagline}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-paper transition-colors hover:text-accent"
            >
              {siteConfig.navCta}
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-paper/60 transition-colors hover:text-accent">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Solusi footer">
            <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
              Solutions
            </h2>
            <ul className="mt-5 space-y-3">
              {solutions.items.map((item) => (
                <li key={item.id}>
                  <Link href={`/solutions#${item.id}`} className="text-sm text-paper/60 transition-colors hover:text-accent">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-paper/60">
              <li>
                <WhatsAppLink
                  message={contactSection.whatsappMessage}
                  context="footer"
                  className="transition-colors hover:text-accent"
                >
                  WhatsApp
                </WhatsAppLink>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-accent">
                  Form konsultasi
                </Link>
              </li>
            </ul>
            <h2 className="mt-8 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
              Social media
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-paper/50">{footer.socialNote}</p>
            <WhatsAppLink
              message={contactSection.whatsappMessage}
              context="footer_social"
              className="mt-3 inline-block text-xs font-bold text-accent hover:text-paper"
            >
              WhatsApp resmi SOLVORA
            </WhatsAppLink>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {brand.name} — {brand.essence}</p>
          <p>{brand.category}</p>
        </div>
      </div>
    </footer>
  );
}
