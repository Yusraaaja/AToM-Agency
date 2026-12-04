import { ChartIcon, CheckIcon, GlobeIcon, WorkflowIcon } from "@/components/icons";

/**
 * Mockup dashboard murni CSS. Menampilkan komponen order, inventory,
 * laporan, dan aktivitas tanpa angka yang diklaim sebagai data klien nyata.
 */
export function SolvoraVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[600px] pb-8">
      <div
        className="pointer-events-none absolute inset-x-6 -top-4 bottom-3 rounded-[2rem] border border-accent/20"
        aria-hidden="true"
      />

      <div aria-hidden="true">
        {/* Kartu katalog mengambang */}
        <div className="absolute -right-2 -top-4 hidden w-[58%] rotate-[4deg] overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-[0_35px_60px_-45px_rgba(0,0,0,0.95)] sm:block">
          <div className="flex h-8 items-center gap-2 border-b border-line bg-surface px-3">
            <GlobeIcon className="h-3.5 w-3.5 text-accent" />
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-paper/65">
              product catalog
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 p-3">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="overflow-hidden rounded-lg border border-line bg-ink">
                <div className={`h-9 ${item === 1 ? "bg-accent/25" : "bg-surface/60"}`} />
                <div className="space-y-1 p-1.5">
                  <span className="block h-1 w-full rounded-full bg-paper/25" />
                  <span className="block h-1 w-2/3 rounded-full bg-paper/15" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard utama */}
        <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-[0_45px_90px_-55px_rgba(0,0,0,0.95)]">
          <div className="flex h-10 items-center gap-2 border-b border-line bg-surface px-4">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-paper/25" />
            <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
              solvora / business workspace
            </span>
            <span className="ml-auto h-4 w-16 rounded-full border border-line bg-ink" />
          </div>

          <div className="grid grid-cols-[54px_1fr] sm:grid-cols-[116px_1fr]">
            <div className="border-r border-line bg-ink/60 p-2.5 sm:p-3">
              <div className="mb-6 flex h-5 w-5 items-center justify-center rounded bg-accent">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-ink" />
              </div>
              {["Overview", "Orders", "Inventory", "Reports", "Activity"].map((label, index) => (
                <div key={label} className="mb-3.5 flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${index === 0 ? "bg-accent" : "bg-paper/20"}`}
                  />
                  <span className="hidden truncate text-[10px] text-paper/60 sm:block">{label}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="mb-2 h-2.5 w-28 rounded-full bg-paper/80" />
                  <div className="h-1.5 w-20 rounded-full bg-paper/20" />
                </div>
                <span className="rounded-full border border-accent/40 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-accent">
                  Ringkasan
                </span>
              </div>

              {/* KPI ringkas tanpa angka hasil bisnis */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {["Orders", "Inventory", "Reporting"].map((label, index) => (
                  <div key={label} className="rounded-xl border border-line bg-surface p-2.5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[8px] uppercase tracking-wider text-paper/60">{label}</span>
                      <span className={`h-1.5 w-1.5 rounded-full ${index === 0 ? "bg-accent" : "bg-paper/25"}`} />
                    </div>
                    <div className="space-y-1.5">
                      <span className="block h-1.5 w-full rounded-full bg-paper/15" />
                      <span className="block h-1.5 w-3/5 rounded-full bg-paper/10" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Grafik laporan */}
              <div className="mt-3 rounded-xl border border-line bg-ink/60 p-3">
                <div className="mb-3 flex items-center gap-2">
                  <ChartIcon className="h-3.5 w-3.5 text-accent" />
                  <span className="h-1.5 w-20 rounded-full bg-paper/25" />
                </div>
                <div className="flex h-12 items-end gap-1.5">
                  {[30, 52, 38, 68, 46, 80, 60, 92, 70].map((height, index) => (
                    <span
                      key={index}
                      className={`flex-1 rounded-t-sm ${index === 7 ? "bg-accent" : "bg-surface/80"}`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Aktivitas pesanan */}
              <div className="mt-3 rounded-xl border border-dashed border-line px-3 py-2.5">
                <div className="mb-2 flex items-center gap-2">
                  <WorkflowIcon className="h-3.5 w-3.5 text-accent" />
                  <span className="h-1.5 w-24 rounded-full bg-paper/25" />
                </div>
                {["Order masuk", "Proses produksi", "Siap kirim"].map((step, index) => (
                  <div key={step} className="flex items-center gap-2 py-1">
                    <span
                      className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                        index === 0 ? "border-accent bg-accent text-ink" : "border-accent/50 text-accent"
                      }`}
                    >
                      {index === 0 ? <CheckIcon className="h-2 w-2" /> : null}
                    </span>
                    <span className="text-[8px] text-paper/55 sm:text-[9px]">{step}</span>
                    <span className="ml-auto h-1 w-10 rounded-full bg-paper/15" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-6 left-2 hidden items-center gap-2.5 rounded-xl bg-accent px-4 py-3 text-ink shadow-xl sm:flex">
          <WorkflowIcon className="h-4 w-4" />
          <span className="text-[11px] font-bold leading-tight">Proses lebih teratur</span>
        </div>
      </div>

      <p className="mt-7 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-paper/45">
        Mockup ilustratif — bukan data atau implementasi klien nyata
      </p>
    </div>
  );
}
