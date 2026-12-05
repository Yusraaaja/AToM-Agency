import type { InsightArticle } from "@/config/site";

/** Cover editorial berbasis CSS — ringan, lokal, dan bukan screenshot artikel. */
export function InsightCover({
  variant,
  featured = false,
}: {
  variant: InsightArticle["visual"];
  featured?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-ink ${
        featured ? "h-52 sm:h-60" : "h-32"
      }`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(163,230,53,0.12),transparent_55%)]" />

      {variant === "website" ? (
        <div className="absolute inset-x-5 top-5 bottom-5 rounded-lg border border-line bg-ink-soft">
          <div className="flex h-6 items-center gap-1.5 border-b border-line px-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-1 w-10 rounded-full bg-paper/20" />
          </div>
          <div className="grid grid-cols-3 gap-2 p-2 sm:p-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded border border-line bg-surface/40 p-1 sm:p-1.5">
                <div className={`mb-1 h-4 rounded-sm sm:mb-1.5 sm:h-5 ${i === 1 ? "bg-accent/30" : "bg-surface"}`} />
                <div className="h-1 w-full rounded-full bg-paper/20" />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {variant === "orders" ? (
        <div className="absolute inset-x-5 top-5 bottom-5 rounded-lg border border-line bg-ink-soft p-2 sm:p-3">
          <div className="mb-2 h-2 w-24 rounded-full bg-paper/70 sm:mb-3" />
          {(featured
            ? ["Pesanan masuk", "Diproses", "Selesai"]
            : ["Pesanan masuk", "Diproses"]
          ).map((label, i) => (
            <div key={label} className="mb-1.5 flex items-center justify-between rounded border border-line bg-surface/40 px-2 py-1 sm:mb-2 sm:px-2.5 sm:py-1.5">
              <span className="text-[9px] text-muted">{label}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-accent" : "bg-line"}`} />
            </div>
          ))}
        </div>
      ) : null}

      {variant === "system" ? (
        <div className="absolute inset-x-5 top-5 bottom-5">
          <div className="absolute left-0 top-1 h-20 w-3/5 rounded-lg border border-line bg-ink-soft p-2 sm:top-2 sm:h-24 sm:p-3">
            <div className="mb-3 h-2 w-16 rounded-full bg-paper/60" />
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded-full bg-paper/15" />
              <div className="h-1 w-4/5 rounded-full bg-paper/15" />
            </div>
          </div>
          <div className="absolute bottom-1 right-0 h-20 w-3/5 rounded-lg border border-accent/40 bg-surface/40 p-2 sm:bottom-2 sm:h-24 sm:p-3">
            <div className="mb-3 h-2 w-14 rounded-full bg-accent/70" />
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded-full bg-paper/20" />
              <div className="h-1 w-2/3 rounded-full bg-paper/20" />
            </div>
          </div>
        </div>
      ) : null}

      {variant === "inventory" ? (
        <div className="absolute inset-x-5 top-5 bottom-5 grid grid-cols-4 content-center gap-2">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              className={`h-9 rounded-sm border border-line sm:h-12 ${i === 5 ? "bg-accent/40" : "bg-surface/50"}`}
            />
          ))}
        </div>
      ) : null}

      {variant === "automation" ? (
        <div className="absolute inset-x-5 top-5 bottom-5">
          <div className="absolute left-1/2 top-1/2 h-px w-4/5 -translate-x-1/2 -translate-y-1/2 bg-line" />
          <div className="absolute left-[6%] top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink-soft" />
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-accent/15">
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>
          <div className="absolute right-[6%] top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink-soft" />
        </div>
      ) : null}

      {variant === "strategy" ? (
        <div className="absolute inset-x-5 top-5 bottom-5 rounded-lg border border-line bg-ink-soft p-3">
          <div className="mb-3 h-2 w-20 rounded-full bg-paper/60" />
          <div className="flex h-10 items-end gap-2 sm:h-16">
            {[35, 55, 42, 72, 60, 88].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-sm ${i === 5 ? "bg-accent" : "bg-surface"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      ) : null}

      <span className="absolute bottom-2 right-2 rounded bg-ink/85 px-2 py-1 font-mono text-[8px] uppercase tracking-wide text-muted">
        ilustrasi
      </span>
    </div>
  );
}
