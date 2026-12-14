import { Suspense } from "react";
import type { Metadata } from "next";
import { WorksClient } from "@/components/sections/WorksClient";

export const metadata: Metadata = {
  title: "Karya & Output Statistik",
  description:
    "Studi kasus sistem informasi, pipeline pengolahan data, infografis strategis, dan pendampingan survei lapangan tim MagangHub BPS Kabupaten Karo.",
};

export default function WorksPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-fg-muted">
          Memuat portofolio proyek...
        </div>
      }
    >
      <WorksClient />
    </Suspense>
  );
}
