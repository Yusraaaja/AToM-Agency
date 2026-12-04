"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { ChevronDownIcon } from "@/components/icons";

export function FaqSection() {
  const { faq } = siteConfig;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-t border-line/70 bg-ink py-24 sm:py-28 lg:py-32">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {faq.eyebrow}
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.05em] text-copy sm:text-5xl">
              Pertanyaan yang Sering <em className="font-editorial italic text-accent">Diajukan.</em>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted">{faq.description}</p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {faq.items.map((item, index) => {
              const isOpen = open === index;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-base font-semibold leading-snug text-copy transition-colors group-hover:text-accent">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen ? "border-accent bg-accent text-ink" : "border-line text-accent"
                        }`}
                      >
                        <ChevronDownIcon className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} hidden={!isOpen} className="pb-6 pr-10">
                    <p className="text-sm leading-relaxed text-paper/65">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
