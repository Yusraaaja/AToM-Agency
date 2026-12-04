import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-24">
      <div className="container-page">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          404 — Halaman tidak ditemukan
        </p>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.05em] text-copy sm:text-5xl">
          Halaman yang Anda cari tidak tersedia.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          Kembali ke beranda untuk melihat solusi, portfolio, dan cara menghubungi SOLVORA.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-paper"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Kembali ke beranda
        </Link>
      </div>
    </section>
  );
}
