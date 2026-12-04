import { siteConfig } from "@/config/site";
import { Section } from "@/components/Section";
import { EditorialTitle } from "@/components/EditorialTitle";

export function WorkProcess() {
  const { process } = siteConfig;

  return (
    <Section
      id="cara-kerja"
      eyebrow={process.eyebrow}
      title={<EditorialTitle title={process.title} accent={process.titleAccent} />}
      description={process.description}
      tone="light"
    >
      <div className="relative mt-14">
        {/* Garis timeline horizontal (desktop) / vertikal (mobile) */}
        <div className="pointer-events-none absolute left-4 top-0 hidden h-full w-px bg-ink/15 lg:left-0 lg:top-5 lg:block lg:h-px lg:w-full" aria-hidden="true" />

        <ol className="relative grid gap-8 pl-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5 lg:pl-0">
          {process.steps.map((step) => (
            <li key={step.number} className="relative">
              <span className="absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 bg-paper font-mono text-[10px] font-bold text-surface lg:static lg:mb-6 lg:flex">
                {step.number}
              </span>
              <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
