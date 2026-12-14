"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  FolderKanban,
  Mail,
  Quote,
  Sparkles,
} from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { DigitalIdCard } from "@/components/sections/DigitalIdCard";
import { Badge } from "@/components/ui/Badge";
import type { Member, Project } from "@/types";

interface MemberSpotlightClientProps {
  member: Member;
  relatedProjects: Project[];
  prevMember: Member;
  nextMember: Member;
}

export function MemberSpotlightClient({
  member,
  relatedProjects,
  prevMember,
  nextMember,
}: MemberSpotlightClientProps) {
  const { isOfficial } = useMode();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mb-6 flex items-center justify-between no-print">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-sm font-semibold text-fg-secondary hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Direktori Tim
        </Link>
        <Badge variant={isOfficial ? "accent" : "warm"}>
          {isOfficial ? "Mode Official Profile" : "Mode After-Hours Candid"}
        </Badge>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Shareable Digital ID Card */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <DigitalIdCard member={member} />
          </div>
        </div>

        {/* Right: Detailed Bio, Highlights, Projects, Fun Facts */}
        <div className="space-y-6 lg:col-span-8">
          {/* Intro & Quote */}
          <div className="surface-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{member.division}</Badge>
              {member.isLeadDeveloper && (
                <Badge variant="warm">
                  <Code2 className="h-3 w-3" />
                  Lead Developer Portfolio
                </Badge>
              )}
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-fg sm:text-3xl">
                {member.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-accent">
                {isOfficial ? member.officialRole : member.afterHoursTitle}
              </p>
            </div>

            <p className="text-base leading-relaxed text-fg-secondary">
              {isOfficial ? member.officialBio : member.afterHoursStory}
            </p>

            <blockquote className="rounded-2xl border-l-4 border-accent bg-subtle/70 p-4 text-sm italic text-fg">
              <Quote className="mb-1.5 h-4 w-4 text-accent opacity-70" />
              &ldquo;
              {isOfficial ? member.quoteOfficial : member.quoteAfterHours}
              &rdquo;
            </blockquote>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2 pt-1 no-print">
              {member.socials.linkedin && (
                <a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-subtle px-3 py-1.5 text-xs font-semibold text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  LinkedIn
                </a>
              )}
              {member.socials.github && (
                <a
                  href={member.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-subtle px-3 py-1.5 text-xs font-semibold text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                  </svg>
                  GitHub
                </a>
              )}
              {member.socials.instagram && (
                <a
                  href={member.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-subtle px-3 py-1.5 text-xs font-semibold text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>
                  Instagram
                </a>
              )}
              {member.socials.email && (
                <a
                  href={`mailto:${member.socials.email}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-subtle px-3 py-1.5 text-xs font-semibold text-fg-secondary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </a>
              )}
            </div>
          </div>

          {/* Contributions & Skills */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="surface-card rounded-3xl p-6 space-y-4">
              <h2 className="text-base font-bold text-fg">
                Kontribusi & Pencapaian Utama
              </h2>
              <ul className="space-y-3">
                {member.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-secondary"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-3xl p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold text-fg">
                  Keahlian & Perangkat Kerja
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-line bg-subtle px-3 py-1 font-mono text-xs font-medium text-fg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-line pt-4">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-fg">
                  <Sparkles className="h-4 w-4 text-accent-secondary" />
                  Fun Facts & Sisi Personal
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {member.funFacts.map((fact) => (
                    <li
                      key={fact}
                      className="text-xs leading-relaxed text-fg-secondary"
                    >
                      • {fact}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Works */}
          {relatedProjects.length > 0 && (
            <div className="surface-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-fg">
                  <FolderKanban className="h-4 w-4 text-accent" />
                  Terlibat dalam Karya & Proyek
                </h2>
                <Link
                  href="/works"
                  className="text-xs font-semibold text-accent hover:underline"
                >
                  Semua Karya →
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/works?focus=${project.slug}`}
                    className="rounded-2xl border border-line bg-subtle/60 p-4 hover:border-accent/40 transition-colors"
                  >
                    <Badge variant="outline">{project.category}</Badge>
                    <h3 className="mt-2 text-sm font-bold text-fg">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-fg-secondary">
                      {project.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Prev / Next Member */}
          <div className="flex items-center justify-between gap-4 pt-2 no-print">
            <Link
              href={`/team/${prevMember.slug}`}
              className="surface-card flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold text-fg-secondary hover:border-accent/40 hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{prevMember.name}</span>
            </Link>
            <Link
              href={`/team/${nextMember.slug}`}
              className="surface-card flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold text-fg-secondary hover:border-accent/40 hover:text-accent text-right"
            >
              <span>{nextMember.name}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
