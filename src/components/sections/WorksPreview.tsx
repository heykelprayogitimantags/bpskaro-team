"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FolderKanban } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { projects } from "@/data/projects";

export function WorksPreview() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="border-y border-line bg-subtle/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <Badge variant="accent">
              <FolderKanban className="h-3 w-3" />
              Portofolio & Output Kerja
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
              Sistem, Pengolahan Data & Karya Nyata
            </h2>
            <p className="max-w-2xl text-sm text-fg-secondary">
              Studi kasus terukur mengenai pengembangan aplikasi web, pipeline validasi data survei, hingga publikasi infografis strategis Kabupaten Karo.
            </p>
          </div>
          <Link href="/works" className="shrink-0">
            <Button variant="outline">
              Semua Studi Kasus
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <Link
                href={`/works?focus=${project.slug}`}
                className="surface-card group flex h-full flex-col justify-between rounded-2xl p-6 hover:-translate-y-1 hover:border-accent/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{project.category}</Badge>
                    <span className="font-mono text-[11px] text-fg-muted">
                      {project.period}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-fg group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-accent">
                    <span>{project.metrics[0]?.value}</span>
                    <span className="inline-flex items-center gap-1">
                      Baca Studi Kasus
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
