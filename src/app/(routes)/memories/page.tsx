"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { AmbientAudioPlayer } from "@/components/sections/AmbientAudioPlayer";
import { Badge } from "@/components/ui/Badge";
import { memoryPhotos, timelineEvents } from "@/data/timeline";
import { cn } from "@/lib/utils";
import type { MemoryPhoto } from "@/types";

const photoCategories: Array<"Semua" | MemoryPhoto["category"]> = [
  "Semua",
  "Kantor BPS",
  "Survei Lapangan",
  "Kebersamaan",
  "Eksplorasi Karo",
];

const paletteGradients: Record<MemoryPhoto["palette"], string> = {
  "bps-blue": "from-[#005B9F] via-[#0284C7] to-[#0F172A]",
  "sinabung-mist": "from-slate-700 via-sky-800 to-slate-900",
  "berastagi-amber": "from-amber-600 via-orange-700 to-slate-900",
  "night-kabanjahe": "from-indigo-900 via-slate-900 to-sky-950",
};

export default function MemoriesPage() {
  const { isOfficial } = useMode();
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | MemoryPhoto["category"]
  >("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const markFailed = (url: string) => {
    setFailedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const filteredPhotos =
    selectedCategory === "Semua"
      ? memoryPhotos
      : memoryPhotos.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header + Audio */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <Badge variant={isOfficial ? "accent" : "warm"}>
            <Camera className="h-3 w-3" />
            Interactive Memories & Timeline
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
            Lini Masa Perjalanan & Galeri Kapsul Waktu
          </h1>
          <p className="text-base leading-relaxed text-fg-secondary">
            {isOfficial
              ? "Dokumentasi kronologis kegiatan pembinaan, survei lapangan, dan pencapaian program MagangHub dari minggu pertama hingga akhir masa pengabdian."
              : "Dari kemeja rapi hari pertama sampai malam jagung bakar di Berastagi—semua momen terbaik tim terekam di sini."}
          </p>
        </div>

        <AmbientAudioPlayer />
      </div>

      {/* Chronological Timeline */}
      <section className="mt-12">
        <div className="flex items-center gap-2 text-sm font-bold text-fg">
          <Clock className="h-4 w-4 text-accent" />
          <h2>Lini Masa Kronologis Program</h2>
        </div>

        <div className="relative mt-6 space-y-5 border-l-2 border-line pl-6 sm:pl-8">
          {timelineEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="surface-card relative rounded-2xl p-5 sm:p-6"
            >
              {/* Timeline dot */}
              <span
                className="absolute -left-[33px] sm:-left-[41px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-surface bg-accent shadow-sm"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-accent">
                  {event.phase}
                </span>
                <span className="rounded-full border border-line bg-subtle px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">
                  {event.date}
                </span>
              </div>

              <h3 className="mt-2 text-lg font-bold text-fg">{event.title}</h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-fg-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {event.location}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {isOfficial ? event.officialSummary : event.afterHoursNote}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {event.tags.map((tag) => (
                  <Badge key={tag} variant="default">
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bento Grid Gallery */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-fg">
              Galeri Bento Grid & Lightbox
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Klik kartu momen mana saja untuk membuka tampilan Lightbox penuh.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {photoCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  selectedCategory === cat
                    ? "border-accent bg-accent text-white"
                    : "border-line bg-surface text-fg-secondary hover:border-accent/40 hover:text-fg"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid auto-rows-[210px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-line p-5 text-left text-white shadow-md transition-transform hover:-translate-y-1 cursor-pointer bg-gradient-to-br",
                paletteGradients[photo.palette],
                photo.span === "wide" && "sm:col-span-2",
                photo.span === "tall" && "sm:row-span-2"
              )}
            >
              {/* Real Memory Photo (when imageUrl is provided) */}
              {photo.imageUrl && !failedUrls[photo.imageUrl] ? (
                <>
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    onError={() => markFailed(photo.imageUrl as string)}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-black/35"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div
                  className="pointer-events-none absolute inset-0 bg-uis-pattern opacity-10"
                  aria-hidden="true"
                />
              )}

              <div className="relative flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
                  {photo.category}
                </span>
                <span className="rounded-lg bg-black/25 p-1.5 opacity-80 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="relative space-y-1.5">
                <p className="font-mono text-[11px] text-white/75">
                  {photo.date} · {photo.location}
                </p>
                <h3 className="text-base font-bold leading-snug">
                  {photo.title}
                </h3>
                <p className="line-clamp-2 text-xs text-white/85 leading-relaxed">
                  {isOfficial ? photo.captionOfficial : photo.captionAfterHours}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-slate-900 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={cn(
                "relative flex h-72 sm:h-96 flex-col justify-between overflow-hidden p-6 bg-gradient-to-br",
                paletteGradients[activePhoto.palette]
              )}
            >
              {activePhoto.imageUrl && !failedUrls[activePhoto.imageUrl] && (
                <>
                  <Image
                    src={activePhoto.imageUrl}
                    alt={activePhoto.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 672px"
                    onError={() => markFailed(activePhoto.imageUrl as string)}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-black/40"
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="relative flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                  {activePhoto.category} · {activePhoto.date}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="rounded-xl bg-black/40 p-2 text-white hover:bg-black/60 cursor-pointer"
                  aria-label="Tutup lightbox"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative">
                <p className="inline-flex items-center gap-1.5 text-xs text-white/80">
                  <MapPin className="h-3.5 w-3.5" />
                  {activePhoto.location}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">
                  {activePhoto.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm leading-relaxed text-slate-200">
                {isOfficial
                  ? activePhoto.captionOfficial
                  : activePhoto.captionAfterHours}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-xs text-slate-400">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:bg-white/15 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
