"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  Layers,
  Target,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MemberAvatar } from "@/components/ui/MemberAvatar";
import { getMemberBySlug } from "@/data/members";
import { PROJECT_CATEGORIES, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types";

export function WorksClient() {
  const searchParams = useSearchParams();
  const focusSlug = searchParams.get("focus");

  const [category, setCategory] = useState<"Semua" | ProjectCategory>("Semua");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [dismissedFocusSlug, setDismissedFocusSlug] = useState<string | null>(
    null
  );

  const effectiveSlug =
    selectedSlug ?? (dismissedFocusSlug === focusSlug ? null : focusSlug);
  const activeProject: Project | null = effectiveSlug
    ? projects.find((p) => p.slug === effectiveSlug) ?? null
    : null;

  const closeModal = () => {
    setSelectedSlug(null);
    if (focusSlug) {
      setDismissedFocusSlug(focusSlug);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSlug(null);
        if (focusSlug) setDismissedFocusSlug(focusSlug);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusSlug]);

  const filtered =
    category === "Semua"
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-3xl space-y-3">
        <Badge variant="accent">
          <FolderKanban className="h-3 w-3" />
          Works & Statistical Output
        </Badge>
        <h1 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
          Studi Kasus Proyek & Output Statistik
        </h1>
        <p className="text-base leading-relaxed text-fg-secondary">
          Dokumentasi hasil kerja nyata tim MagangHub BPS Kabupaten Karo—mulai dari pengembangan sistem berbasis web, pipeline validasi data, visualisasi infografis, hingga pendampingan survei lapangan.
        </p>
      </div>

      {/* Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(["Semua", ...PROJECT_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
              category === cat
                ? "border-accent bg-accent text-white"
                : "border-line bg-surface text-fg-secondary hover:border-accent/40 hover:text-fg"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.05 }}
            onClick={() => setSelectedSlug(project.slug)}
            className="surface-card group flex cursor-pointer flex-col justify-between rounded-3xl p-6 sm:p-7 hover:-translate-y-1 hover:border-accent/50"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{project.category}</Badge>
                  <Badge variant="default">{project.division}</Badge>
                </div>
                <span className="font-mono text-xs text-fg-muted">
                  {project.period}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-fg group-hover:text-accent transition-colors">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-medium text-fg-muted">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {project.summary}
              </p>

              {/* Metrics Preview */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-line bg-subtle/70 p-2.5"
                  >
                    <p className="text-[10px] text-fg-muted">{metric.label}</p>
                    <p className="mt-0.5 text-xs font-bold text-fg">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
              <div className="flex -space-x-2">
                {project.contributorSlugs.slice(0, 4).map((slug) => {
                  const m = getMemberBySlug(slug);
                  if (!m) return null;
                  return (
                    <div
                      key={slug}
                      className="ring-2 ring-surface rounded-xl"
                      title={m.name}
                    >
                      <MemberAvatar member={m} size="sm" />
                    </div>
                  );
                })}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                Detail Studi Kasus
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-5 top-5 rounded-xl border border-line bg-subtle p-2 text-fg-secondary hover:text-fg cursor-pointer"
              aria-label="Tutup studi kasus"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{activeProject.category}</Badge>
                <Badge variant="default">{activeProject.division}</Badge>
                <span className="font-mono text-xs text-fg-muted">
                  {activeProject.period}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-fg">
                {activeProject.title}
              </h2>
              <p className="text-sm text-fg-secondary">
                {activeProject.subtitle}
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {activeProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-line bg-subtle p-3.5"
                >
                  <p className="text-[11px] text-fg-muted">{metric.label}</p>
                  <p className="mt-1 text-sm font-extrabold text-accent">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-fg-secondary">
              <div className="rounded-2xl border border-line bg-subtle/50 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fg">
                  <Target className="h-4 w-4 text-accent-warm" />
                  Latar Belakang & Permasalahan
                </h3>
                <p className="mt-2">{activeProject.problem}</p>
              </div>

              <div className="rounded-2xl border border-line bg-subtle/50 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fg">
                  <Wrench className="h-4 w-4 text-accent" />
                  Solusi & Implementasi
                </h3>
                <p className="mt-2">{activeProject.solution}</p>
              </div>

              <div className="rounded-2xl border border-line bg-subtle/50 p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Dampak & Hasil Nyata
                </h3>
                <p className="mt-2">{activeProject.impact}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fg-muted">
                <Layers className="h-3.5 w-3.5" />
                Teknologi & Instrumen
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-line bg-subtle px-3 py-1 font-mono text-xs text-fg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fg-muted">
                <Users className="h-3.5 w-3.5" />
                Kontributor Tim
              </h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {activeProject.contributorSlugs.map((slug) => {
                  const member = getMemberBySlug(slug);
                  if (!member) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/team/${member.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-line bg-subtle px-3 py-1.5 text-xs font-semibold text-fg hover:border-accent/50 hover:text-accent transition-colors"
                    >
                      <MemberAvatar member={member} size="sm" className="h-6 w-6 text-[10px] rounded-lg" />
                      <span>{member.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={closeModal}
              >
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
