import { siteConfig } from "@/config/site";

/**
 * Komponen lama yang dipertahankan untuk kompatibilitas.
 * Tidak dirender di navigasi baru; FIND YOUR SOLUTION memakai
 * BusinessNeedsSection.
 */
export function ProblemSolution() {
  const { problemSolution } = siteConfig;

  return (
    <section id="masalah" className="scroll-mt-24 border-t border-line/70 bg-ink py-20">
      <div className="container-page">
        <h2 className="font-display text-4xl font-bold tracking-tight text-copy">
          {problemSolution.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-muted">{problemSolution.description}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problemSolution.items.map((item) => (
            <li key={item.problem} className="rounded-xl border border-line bg-ink-soft p-5">
              <h3 className="font-display text-lg font-semibold text-copy">{item.problem}</h3>
              <p className="mt-2 text-sm text-paper/60">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
