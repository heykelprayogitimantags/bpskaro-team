"use client";

import Link from "next/link";
import { BarChart3, MapPin } from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";

export function Footer() {
  const { isOfficial } = useMode();

  return (
    <footer className="mt-auto border-t border-line bg-surface/80 no-print">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                <BarChart3 className="h-4 w-4" />
              </div>
              <span className="font-bold text-fg">
                MagangHub BPS Kabupaten Karo
              </span>
            </div>
            <p className="text-sm leading-relaxed text-fg-secondary max-w-sm">
              {isOfficial
                ? "Portofolio kolaboratif dan dokumentasi kontribusi 12 peserta program MagangHub di Badan Pusat Statistik Kabupaten Karo, Sumatera Utara."
                : "Kapsul waktu digital untuk mengenang setiap baris kode, perjalanan survei berkabut, dan kehangatan tawa di Tanah Karo."}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-fg-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              Kabanjahe, Kabupaten Karo, Sumatera Utara
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg-muted">
              Navigasi
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-fg-secondary">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-accent transition-colors">
                  Direktori Tim
                </Link>
              </li>
              <li>
                <Link href="/works" className="hover:text-accent transition-colors">
                  Karya & Output
                </Link>
              </li>
              <li>
                <Link href="/memories" className="hover:text-accent transition-colors">
                  Lini Masa & Galeri
                </Link>
              </li>
              <li>
                <Link href="/wishes" className="hover:text-accent transition-colors">
                  Wall of Wishes
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-fg-muted">
              Arsitektur & Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                "Next.js App Router",
                "TypeScript",
                "Tailwind CSS",
                "Framer Motion",
                "Supabase",
                "Vercel Ready",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] text-fg-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="text-xs text-fg-muted pt-1">
              Tip: Tekan{" "}
              <kbd className="rounded border border-line bg-subtle px-1.5 py-0.5 font-mono text-[10px]">
                Ctrl + K
              </kbd>{" "}
              kapan saja untuk pencarian cepat.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-fg-muted sm:flex-row">
          <p>
            © 2026 Tim MagangHub BPS Kabupaten Karo. Dibangun dengan dedikasi untuk portofolio profesional.
          </p>
          <p>Menghormati pedoman identitas Badan Pusat Statistik (BPS) Kabupaten Karo.</p>
        </div>
      </div>
    </footer>
  );
}
