"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Code2,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { ModeToggle } from "@/components/layout/ModeToggle";
import { useMode } from "@/components/providers/ModeProvider";
import { Badge } from "@/components/ui/Badge";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const { isOfficial } = useMode();

  return (
    <section className="relative overflow-hidden bg-hero-glow border-b border-line">
      {/* Subtle Uis Karo Motif */}
      <div
        className="pointer-events-none absolute inset-0 bg-uis-pattern opacity-[0.045]"
        aria-hidden="true"
      />

      {/* Mountain Silhouette Bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 text-accent"
        aria-hidden="true"
      >
        <Image
          src="/patterns/karo-mountains.svg"
          alt=""
          fill
          className="object-cover object-bottom opacity-80"
          priority
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant={isOfficial ? "accent" : "warm"}>
                {isOfficial ? (
                  <>
                    <Briefcase className="h-3 w-3" />
                    Official Showcase · BPS Kabupaten Karo
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3" />
                    After-Hours · Kapsul Waktu Digital
                  </>
                )}
              </Badge>
              <Badge variant="outline">
                <MapPin className="h-3 w-3 text-accent" />
                Kabanjahe, Sumatera Utara
              </Badge>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-fg sm:text-5xl lg:text-6xl leading-[1.1]">
              {isOfficial ? (
                <>
                  12 Talenta MagangHub,{" "}
                  <span className="text-accent">Satu Dedikasi Data</span> untuk
                  Tanah Karo.
                </>
              ) : (
                <>
                  Di Balik Angka Statistik, Ada{" "}
                  <span className="text-accent-secondary">Cerita, Kopi</span> &
                  Kebersamaan.
                </>
              )}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
              {isOfficial
                ? "Portofolio kolaboratif resmi peserta program MagangHub di Badan Pusat Statistik (BPS) Kabupaten Karo. Mendokumentasikan inovasi sistem informasi, pengolahan data survei nasional, visualisasi statistik, hingga profil profesional ke-12 anggota tim."
                : "Saat kemeja kerja diganti jaket hangat Kabanjahe: kumpulan cerita balik layar, petualangan survei menembus kabut Sinabung, fakta unik tiap personel, dan pesan kenangan abadi tim MagangHub."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/team">
                <Button size="lg" variant="primary">
                  <Users className="h-4 w-4" />
                  Jelajahi 12 Talenta
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/works">
                <Button size="lg" variant="outline">
                  <Code2 className="h-4 w-4" />
                  Karya & Output Statistik
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3 text-xs text-fg-muted">
              <span className="font-medium text-fg-secondary">
                Coba Dual-Mode Experience:
              </span>
              <ModeToggle />
            </div>
          </motion.div>

          {/* Right Column: Executive Status Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-center rounded-2xl border border-line bg-subtle/50 px-4 py-4">
                <BrandLogo variant="full" />
              </div>

              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                    Cohort Registry · 2026
                  </p>
                  <h2 className="text-base font-bold text-fg mt-0.5">
                    MagangHub × BPS Kab. Karo
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Active Archive
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-line bg-subtle/70 p-4">
                  <p className="text-xs text-fg-muted">Tim Penempatan</p>
                  <p className="mt-1 text-2xl font-extrabold text-fg">5 Divisi</p>
                  <p className="mt-1 text-[11px] text-fg-secondary">
                    IPDS, Sosial, Produksi, Neraca, Umum
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-subtle/70 p-4">
                  <p className="text-xs text-fg-muted">Fokus Utama</p>
                  <p className="mt-1 text-2xl font-extrabold text-accent">
                    {isOfficial ? "Data & TI" : "Memories"}
                  </p>
                  <p className="mt-1 text-[11px] text-fg-secondary">
                    {isOfficial
                      ? "Sistem web, validasi & survei"
                      : "Candid, kuliner & jejak Karo"}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-page/60 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-fg">
                    Quick Access Fitur Unggulan
                  </span>
                  <span className="font-mono text-[11px] text-fg-muted">
                    Ctrl + K
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <Link
                    href="/team/heykel-prayogi-timanta-ginting"
                    className="rounded-xl border border-line bg-surface px-3 py-2 font-medium text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    🪪 Digital ID Card
                  </Link>
                  <Link
                    href="/memories"
                    className="rounded-xl border border-line bg-surface px-3 py-2 font-medium text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    📸 Bento Gallery
                  </Link>
                  <Link
                    href="/#karo-map"
                    className="rounded-xl border border-line bg-surface px-3 py-2 font-medium text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    🗺️ Karo Spot Map
                  </Link>
                  <Link
                    href="/wishes"
                    className="rounded-xl border border-line bg-surface px-3 py-2 font-medium text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    ✍️ Wall of Wishes
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
