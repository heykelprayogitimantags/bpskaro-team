"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useMode } from "@/components/providers/ModeProvider";

interface MetricItem {
  value: number;
  suffix?: string;
  labelOfficial: string;
  labelAfterHours: string;
  subOfficial: string;
  subAfterHours: string;
}

const metricsData: MetricItem[] = [
  {
    value: 12,
    labelOfficial: "Talenta MagangHub",
    labelAfterHours: "Sahabat Seperjuangan",
    subOfficial: "Lintas universitas & disiplin ilmu",
    subAfterHours: "Dari asing jadi keluarga di Kabanjahe",
  },
  {
    value: 5,
    labelOfficial: "Tim Kerja BPS",
    labelAfterHours: "Meja Diskusi Aktif",
    subOfficial: "IPDS, Sosial, Produksi, Neraca & Umum",
    subAfterHours: "Selalu ramai jelang jam makan siang",
  },
  {
    value: 18,
    suffix: "+",
    labelOfficial: "Output & Infografis",
    labelAfterHours: "Momen Foto Candid",
    subOfficial: "Sistem web, validasi & publikasi visual",
    subAfterHours: "Tersimpan aman di galeri kapsul waktu",
  },
  {
    value: 17,
    labelOfficial: "Kecamatan Terpantau",
    labelAfterHours: "Rekomendasi Kopi & Kuliner",
    subOfficial: "Cakupan monitoring & survei Kab. Karo",
    subAfterHours: "Dari Kabanjahe hingga Berastagi",
  },
];

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 32;
    const step = () => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (frame < totalFrames) {
        requestAnimationFrame(step);
      }
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function MetricsCounter() {
  const { isOfficial } = useMode();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metricsData.map((item, idx) => (
          <motion.div
            key={item.labelOfficial}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="surface-card rounded-2xl p-6"
          >
            <div className="text-3xl font-extrabold tracking-tight text-accent sm:text-4xl font-mono">
              <AnimatedNumber target={item.value} suffix={item.suffix} />
            </div>
            <h3 className="mt-2 text-sm font-bold text-fg">
              {isOfficial ? item.labelOfficial : item.labelAfterHours}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-fg-muted">
              {isOfficial ? item.subOfficial : item.subAfterHours}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
