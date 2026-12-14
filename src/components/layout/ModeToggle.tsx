"use client";

import { Briefcase, Sparkles } from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { cn } from "@/lib/utils";

export function ModeToggle({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useMode();

  return (
    <div
      role="group"
      aria-label="Pilih mode tampilan Official atau After-Hours"
      className="inline-flex items-center rounded-xl border border-line bg-subtle p-1"
    >
      <button
        type="button"
        onClick={() => setMode("official")}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
          mode === "official"
            ? "bg-accent text-white shadow-sm"
            : "text-fg-secondary hover:text-fg"
        )}
      >
        <Briefcase className="h-3.5 w-3.5" />
        {!compact && <span>Official</span>}
      </button>

      <button
        type="button"
        onClick={() => setMode("after-hours")}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer",
          mode === "after-hours"
            ? "bg-accent-secondary text-slate-950 shadow-sm"
            : "text-fg-secondary hover:text-fg"
        )}
      >
        <Sparkles className="h-3.5 w-3.5" />
        {!compact && <span>After-Hours</span>}
      </button>
    </div>
  );
}
