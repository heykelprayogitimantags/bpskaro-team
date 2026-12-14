"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Sparkles } from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MemberAvatar } from "@/components/ui/MemberAvatar";
import { members } from "@/data/members";

export function SquadPreview() {
  const { isOfficial } = useMode();
  const featuredMembers = members.slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <Badge variant={isOfficial ? "accent" : "warm"}>
            {isOfficial ? "Direktori Tim Kerja" : "Behind The Scenes Squad"}
          </Badge>
          <h2 className="text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
            {isOfficial
              ? "Mengenal 12 Talenta MagangHub BPS Karo"
              : "Wajah-Wajah di Balik Layar & Lapangan"}
          </h2>
          <p className="max-w-2xl text-sm text-fg-secondary">
            {isOfficial
              ? "Tersebar di 5 tim kerja strategis—mulai dari Pengolahan & TI, Statistik Sosial, Produksi, Neraca & Analisis, hingga Umum."
              : "Klik kartu siapa saja untuk melihat Digital ID Card, fakta unik, dan cerita candid selama di Tanah Karo."}
          </p>
        </div>

        <Link href="/team" className="shrink-0">
          <Button variant="outline">
            Lihat Semua 12 Anggota
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featuredMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
          >
            <Link
              href={`/team/${member.slug}`}
              className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-1 hover:border-accent/50"
            >
              <div>
                <div className="flex items-start gap-4">
                  <MemberAvatar member={member} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="default">{member.division}</Badge>
                      {member.isLeadDeveloper && (
                        <Badge variant="accent">
                          <Code2 className="h-3 w-3" />
                          Lead Dev
                        </Badge>
                      )}
                    </div>
                    <h3 className="mt-2 truncate text-base font-bold text-fg group-hover:text-accent transition-colors">
                      {member.name}
                    </h3>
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
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                <span className="font-mono text-fg-muted">
                  {member.idBadgeNumber}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-accent">
                  {isOfficial ? "Profil & ID Card" : "Fun Facts"}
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
    </section>
  );
}
