"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, type CaseStudy, type CaseStudyStatus } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { PortfolioVisual } from "@/components/PortfolioVisual";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { EditorialTitle } from "@/components/EditorialTitle";
import { ArrowRightIcon, ArrowUpRightIcon, ChevronDownIcon } from "@/components/icons";

const statusStyles: Record<CaseStudyStatus, string> = {
  Prototype: "border-accent/40 bg-accent/10 text-accent",
  "In Development": "border-paper/25 bg-paper/5 text-paper/70",
  "Internal Use": "border-accent/30 bg-accent/10 text-accent",
  "Perlu dikonfirmasi": "border-line bg-ink text-muted",
};

function Visual({ item }: { item: CaseStudy }) {
  return (
    <div className="relative aspect-[16/9] h-full w-full overflow-hidden border-b border-line bg-ink p-4 sm:p-5">
      {item.image ? (
        <Image
          src={item.image}
          alt={item.imageAlt ?? `Tampilan proyek ${item.name}`}
          fill
          sizes="(max-width: 640px) 90vw, 640px"
          className="rounded-xl object-cover"
          loading="lazy"
        />
      ) : (
        <PortfolioVisual variant={item.visual} name={item.name} />
      )}
    </div>
  );
}

export function CaseStudyCard({
  item,
  featured = false,
}: {
  item: CaseStudy;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const detailId = `case-${item.id}`;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-soft transition-colors hover:border-accent/60 ${
        featured ? "lg:col-span-2 lg:flex-row" : ""
      }`}
    >
      <Link
        href={`/portfolio/${item.id}`}
        aria-label={`Buka studi kasus ${item.name}`}
        className={`block shrink-0 ${featured ? "lg:w-[52%]" : ""}`}
      >
        <Visual item={item} />
      </Link>

      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? "lg:p-9" : ""}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-paper/60">
            {item.category}
          </span>
          <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${statusStyles[item.status]}`}>
            {item.status}
          </span>
          {item.demoUrl ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
              Live demo
            </span>
          ) : null}
        </div>

        <h3 className={`mt-5 font-display font-bold tracking-tight text-copy ${featured ? "text-3xl" : "text-2xl"}`}>
          <Link href={`/portfolio/${item.id}`} className="transition-colors hover:text-accent">
            {item.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-paper/60">{item.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {item.showcase.slice(0, featured ? 4 : 3).map((label) => (
            <li key={label} className="rounded-full border border-line px-3 py-1 text-xs text-paper/70">
              {label}
            </li>
          ))}
        </ul>

        <div id={detailId} hidden={!open} className="mt-5 space-y-4 border-t border-line pt-5">
          <dl className="space-y-4">
            {[
              ["Problem", item.problem],
              ["Approach", item.approach],
              ["Solution", item.solution],
              ["Implementation", item.implementation],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[10px] uppercase tracking-wide text-accent">{label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-paper/65">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="font-mono text-[10px] uppercase tracking-wide text-paper/45">
            Teknologi: {item.technologies.length > 0 ? item.technologies.join(" · ") : "belum dicantumkan"}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {item.demoUrl ? (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("portfolio_interaction", { action: "demo_open", project: item.id })}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              {item.demoLabel ?? "Lihat Project"}
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => {
              setOpen((value) => !value);
              trackEvent("portfolio_interaction", { action: "case_study_toggle", project: item.id });
            }}
            aria-expanded={open}
            aria-controls={detailId}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-paper"
          >
            {open ? "Tutup ringkasan" : "Lihat ringkasan studi kasus"}
            <ChevronDownIcon className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
          <Link
            href={`/portfolio/${item.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-copy transition-colors hover:text-accent"
          >
            Detail proyek
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <WhatsAppLink
            message={item.discussionMessage}
            context={`portfolio:${item.id}`}
            eventName="portfolio_interaction"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-paper/70 transition-colors hover:text-accent"
          >
            Diskusikan solusi serupa
            <ArrowUpRightIcon className="h-4 w-4" />
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}

export function Portfolio({ showHeader = true }: { showHeader?: boolean }) {
  const { caseStudies } = siteConfig;

  return (
    <section id="portfolio" className="scroll-mt-24 border-t border-line/70 bg-ink py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        {showHeader ? (
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                {caseStudies.eyebrow}
              </p>
              <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.05em] text-copy sm:text-5xl lg:text-[3.4rem]">
                <EditorialTitle title={caseStudies.title} accent={caseStudies.titleAccent} />
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/60">
                {caseStudies.description}
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3 text-sm font-bold text-copy transition-colors hover:border-accent hover:text-accent"
            >
              Lihat semua proyek
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        ) : null}

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {caseStudies.items.map((item, index) => (
            <CaseStudyCard key={item.id} item={item} featured={index === 0} />
          ))}
        </div>

        <p className="mt-8 max-w-3xl font-mono text-[10px] leading-relaxed text-paper/55">
          Catatan: {caseStudies.note}
        </p>
      </div>
    </section>
  );
}
