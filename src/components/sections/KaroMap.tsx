"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Compass,
  MapPin,
  Mountain,
  Navigation,
  Utensils,
} from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { Badge } from "@/components/ui/Badge";
import { karoSpots } from "@/data/timeline";
import { cn } from "@/lib/utils";
import type { KaroSpot } from "@/types";

const categories: Array<"Semua" | KaroSpot["category"]> = [
  "Semua",
  "Kantor",
  "Survei",
  "Kuliner",
  "Landmark",
];

function SpotIcon({ category }: { category: KaroSpot["category"] }) {
  switch (category) {
    case "Kantor":
      return <Building2 className="h-3.5 w-3.5" />;
    case "Survei":
      return <Compass className="h-3.5 w-3.5" />;
    case "Kuliner":
      return <Utensils className="h-3.5 w-3.5" />;
    case "Landmark":
      return <Mountain className="h-3.5 w-3.5" />;
  }
}

export function KaroMap() {
  const { isOfficial } = useMode();
  const [filter, setFilter] = useState<"Semua" | KaroSpot["category"]>("Semua");
  const [selectedSpot, setSelectedSpot] = useState<KaroSpot>(karoSpots[0]);

  const visibleSpots =
    filter === "Semua"
      ? karoSpots
      : karoSpots.filter((spot) => spot.category === filter);

  return (
    <section
      id="karo-map"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-2">
          <Badge variant={isOfficial ? "accent" : "warm"}>
            <MapPin className="h-3 w-3" />
            Karo Spot Check-in Map
          </Badge>
          <h2 className="text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
            Jejak Lokasi di Tanah Karo Simalem
          </h2>
          <p className="max-w-2xl text-sm text-fg-secondary">
            {isOfficial
              ? "Peta interaktif titik operasional survei lapangan, kantor pusat BPS Kab. Karo di Kabanjahe, serta koridor pengamatan wilayah."
              : "Dari kantor pusat di Kabanjahe, titik ubinan berkabut, sampai spot jagung bakar & bandrek favorit tim di Berastagi."}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                const first =
                  cat === "Semua"
                    ? karoSpots[0]
                    : karoSpots.find((s) => s.category === cat);
                if (first) setSelectedSpot(first);
              }}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                filter === cat
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-surface text-fg-secondary hover:border-accent/40 hover:text-fg"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Interactive Topographic Karo Map */}
        <div className="surface-card relative overflow-hidden rounded-3xl p-4 sm:p-6 lg:col-span-7">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-line bg-subtle/80">
            {/* Custom SVG Topographic Map of Kabupaten Karo */}
            <svg
              viewBox="0 0 800 550"
              className="h-full w-full"
              role="img"
              aria-label="Peta interaktif lokasi MagangHub di Kabupaten Karo"
            >
              <defs>
                <pattern
                  id="karo-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.07"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect width="800" height="550" fill="url(#karo-grid)" className="text-fg" />

              {/* Topographic Contour Rings */}
              <g
                fill="none"
                stroke="currentColor"
                className="text-accent"
                strokeOpacity="0.14"
                strokeWidth="1.2"
              >
                <ellipse cx="250" cy="210" rx="140" ry="95" />
                <ellipse cx="250" cy="210" rx="95" ry="62" />
                <ellipse cx="250" cy="210" rx="48" ry="30" />

                <ellipse cx="515" cy="145" rx="125" ry="82" />
                <ellipse cx="515" cy="145" rx="78" ry="48" />

                <path d="M 110 430 Q 340 360 590 445 T 760 410" strokeDasharray="5 5" />
              </g>

              {/* Danau Toba Northern Tip (Tongging / Merek) */}
              <path
                d="M 470 550 Q 520 445 615 435 Q 705 425 770 550 Z"
                fill="currentColor"
                className="text-accent-secondary"
                fillOpacity="0.14"
              />
              <text
                x="615"
                y="505"
                textAnchor="middle"
                className="fill-current text-[11px] font-semibold opacity-55 text-fg-secondary"
              >
                Danau Toba (Koridor Tongging)
              </text>

              {/* Main Highway Corridor: Berastagi - Kabanjahe - Tigapanah - Merek */}
              <path
                d="M 480 148 Q 445 215 385 298 Q 360 336 392 365 Q 485 375 552 408"
                fill="none"
                stroke="currentColor"
                className="text-fg-muted"
                strokeOpacity="0.32"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 385 298 Q 448 292 512 286"
                fill="none"
                stroke="currentColor"
                className="text-fg-muted"
                strokeOpacity="0.28"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Natural Landmark Labels */}
              <text
                x="248"
                y="170"
                textAnchor="middle"
                className="fill-current text-[11px] font-bold opacity-60 text-fg"
              >
                ▲ Gn. Sinabung (2.460 mdpl)
              </text>
              <text
                x="520"
                y="112"
                textAnchor="middle"
                className="fill-current text-[11px] font-bold opacity-60 text-fg"
              >
                ▲ Gn. Sibayak (2.212 mdpl)
              </text>
            </svg>

            {/* Interactive Pins */}
            {visibleSpots.map((spot) => {
              const isSelected = selectedSpot.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedSpot(spot)}
                  style={{
                    left: `${spot.coordinates.x}%`,
                    top: `${spot.coordinates.y}%`,
                  }}
                  className={cn(
                    "group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer transition-transform",
                    isSelected ? "z-20 scale-110" : "z-10 hover:scale-105"
                  )}
                  aria-label={`Pilih lokasi ${spot.name}`}
                >
                  {isSelected && (
                    <span className="absolute inset-0 -m-2 rounded-full bg-accent/30 animate-ping" />
                  )}
                  <span
                    className={cn(
                      "relative flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-md transition-colors",
                      isSelected
                        ? "border-white bg-accent text-white"
                        : "border-surface bg-surface text-accent hover:bg-accent hover:text-white"
                    )}
                  >
                    <SpotIcon category={spot.category} />
                  </span>
                  <span
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-surface/95 px-2 py-0.5 text-[10px] font-semibold text-fg shadow-sm transition-opacity",
                      isSelected
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100"
                    )}
                  >
                    {spot.district}
                  </span>
                </button>
              );
            })}

            {/* Map Legend Corner */}
            <div className="absolute bottom-3 left-3 rounded-xl border border-line bg-surface/90 px-3 py-1.5 text-[11px] text-fg-secondary backdrop-blur-sm">
              <span className="font-mono font-semibold text-accent">
                {visibleSpots.length}
              </span>{" "}
              titik lokasi aktif · Klik pin untuk detail
            </div>
          </div>
        </div>

        {/* Selected Spot Detail + List */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <motion.div
            key={selectedSpot.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="surface-card rounded-3xl p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <Badge variant="accent">
                  <SpotIcon category={selectedSpot.category} />
                  {selectedSpot.category} · {selectedSpot.district}
                </Badge>
                <h3 className="mt-2.5 text-xl font-bold text-fg">
                  {selectedSpot.name}
                </h3>
              </div>
              <div className="rounded-xl border border-line bg-subtle px-3 py-2 text-right">
                <p className="text-[10px] uppercase tracking-wider text-fg-muted">
                  Check-in
                </p>
                <p className="font-mono text-sm font-bold text-accent">
                  {selectedSpot.visitsCount}×
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-fg-secondary">
              {isOfficial
                ? selectedSpot.officialNote
                : selectedSpot.afterHoursNote}
            </p>

            <div className="flex items-center justify-between border-t border-line pt-3 text-xs text-fg-muted">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Navigation className="h-3.5 w-3.5 text-accent" />
                {selectedSpot.latLng}
              </span>
              <span>Kabupaten Karo</span>
            </div>
          </motion.div>

          {/* Spot Quick Selector List */}
          <div className="surface-card rounded-3xl p-4 space-y-1.5 max-h-[250px] overflow-y-auto">
            <p className="px-2 pb-1 text-xs font-bold uppercase tracking-wider text-fg-muted">
              Daftar Lokasi Check-in
            </p>
            {visibleSpots.map((spot) => {
              const active = spot.id === selectedSpot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedSpot(spot)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors cursor-pointer",
                    active
                      ? "bg-accent/10 text-accent font-semibold"
                      : "text-fg-secondary hover:bg-subtle hover:text-fg"
                  )}
                >
                  <span className="flex items-center gap-2 truncate">
                    <SpotIcon category={spot.category} />
                    <span className="truncate">{spot.name}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                    {spot.district}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
