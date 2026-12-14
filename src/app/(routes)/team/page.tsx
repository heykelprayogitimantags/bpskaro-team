"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  GraduationCap,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { Badge } from "@/components/ui/Badge";
import { MemberAvatar } from "@/components/ui/MemberAvatar";
import { BPS_DIVISIONS, members } from "@/data/members";
import { cn } from "@/lib/utils";
import type { BPSDivision } from "@/types";

export default function TeamPage() {
  const { isOfficial } = useMode();
  const [selectedDivision, setSelectedDivision] = useState<"Semua" | BPSDivision>(
    "Semua"
  );
  const [query, setQuery] = useState("");

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members.filter((m) => {
      const matchesDivision =
        selectedDivision === "Semua" || m.division === selectedDivision;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.officialRole.toLowerCase().includes(q) ||
        m.afterHoursTitle.toLowerCase().includes(q) ||
        m.university.toLowerCase().includes(q) ||
        m.skills.some((s) => s.toLowerCase().includes(q));
      return matchesDivision && matchesQuery;
    });
  }, [selectedDivision, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <Badge variant={isOfficial ? "accent" : "warm"}>
          <Users className="h-3 w-3" />
          Dynamic Squad Directory · 12 Talenta
        </Badge>
        <h1 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
          {isOfficial
            ? "Direktori Tim MagangHub BPS Kabupaten Karo"
            : "Squad 12 MagangHub — Mode After-Hours"}
        </h1>
        <p className="text-base leading-relaxed text-fg-secondary">
          {isOfficial
            ? "Telusuri profil profesional, penempatan tim kerja, keahlian teknis, dan rekam jejak kontribusi ke-12 peserta selama bertugas di BPS Kabupaten Karo."
            : "Kenali sisi santai, julukan akrab, cerita di balik layar, dan fakta unik tiap anggota selama menaklukkan dinginnya Kabanjahe."}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["Semua", ...BPS_DIVISIONS] as const).map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setSelectedDivision(div)}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                selectedDivision === div
                  ? "border-accent bg-accent text-white"
                  : "border-line bg-subtle text-fg-secondary hover:border-accent/40 hover:text-fg"
              )}
            >
              {div}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama, skill, atau kampus..."
            className="w-full rounded-xl border border-line bg-subtle py-2 pl-9 pr-3 text-sm text-fg placeholder:text-fg-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs font-medium text-fg-muted">
        Menampilkan <span className="font-bold text-fg">{filteredMembers.length}</span>{" "}
        dari 12 anggota MagangHub
      </p>

      {/* Grid */}
      {filteredMembers.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-line bg-surface/50 p-12 text-center">
          <p className="text-sm font-semibold text-fg">
            Tidak ada anggota yang cocok dengan filter tersebut.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDivision("Semua");
              setQuery("");
            }}
            className="mt-3 text-xs font-semibold text-accent hover:underline cursor-pointer"
          >
            Reset semua filter
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.25) }}
            >
              <Link
                href={`/team/${member.slug}`}
                className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-1 hover:border-accent/50"
              >
                <div>
                  <div className="flex items-start gap-4">
                    <MemberAvatar member={member} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="default">{member.division}</Badge>
                        {member.isLeadDeveloper && (
                          <Badge variant="accent">
                            <Code2 className="h-3 w-3" />
                            Lead Dev
                          </Badge>
                        )}
                      </div>
                      <h2 className="mt-2 truncate text-base font-bold text-fg group-hover:text-accent transition-colors">
                        {member.name}
                      </h2>
                      <p className="text-xs font-medium text-fg-muted">
                        {isOfficial
                          ? member.officialRole
                          : member.afterHoursTitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-fg-secondary">
                    {isOfficial ? member.officialBio : member.afterHoursStory}
                  </p>

                  {isOfficial ? (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {member.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-4 rounded-xl border border-line bg-subtle/70 px-3 py-2 text-xs text-fg-secondary">
                      <span className="font-semibold text-accent-secondary">
                        Fun Fact:
                      </span>{" "}
                      {member.funFacts[0]}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-fg-muted truncate">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{member.university}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-accent">
                    {isOfficial ? "Spotlight" : "Lihat"}
                    {isOfficial ? (
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
