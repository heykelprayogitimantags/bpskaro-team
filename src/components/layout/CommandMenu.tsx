"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Briefcase,
  Camera,
  FolderKanban,
  Home,
  MessageSquareHeart,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { members } from "@/data/members";
import { projects } from "@/data/projects";
import { useMode } from "@/components/providers/ModeProvider";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { isOfficial, toggleMode } = useMode();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onCustomOpen);
    };
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Navigasi Cepat MagangHub BPS Karo" className="w-full">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <Search className="h-4 w-4 text-fg-muted shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Cari nama anggota, tim BPS, proyek, atau halaman..."
              className="w-full bg-transparent text-sm text-fg placeholder:text-fg-muted focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-fg-muted hover:bg-subtle hover:text-fg cursor-pointer"
              aria-label="Tutup pencarian"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Command.List className="max-h-[360px] overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-8 text-center text-xs text-fg-muted">
              Tidak ditemukan hasil yang cocok.
            </Command.Empty>

            <Command.Group
              heading="Halaman Utama"
              className="px-2 py-1.5 text-xs font-semibold text-fg-muted"
            >
              <Command.Item
                onSelect={() => navigate("/")}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
              >
                <Home className="h-4 w-4 text-accent" />
                <span>Beranda (Showcase & Peta Karo)</span>
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/team")}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
              >
                <Users className="h-4 w-4 text-accent" />
                <span>Direktori 12 Talenta MagangHub</span>
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/works")}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
              >
                <FolderKanban className="h-4 w-4 text-accent" />
                <span>Karya & Output Statistik (/works)</span>
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/memories")}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
              >
                <Camera className="h-4 w-4 text-accent" />
                <span>Lini Masa & Galeri Kenangan (/memories)</span>
              </Command.Item>
              <Command.Item
                onSelect={() => navigate("/wishes")}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
              >
                <MessageSquareHeart className="h-4 w-4 text-accent" />
                <span>Wall of Wishes — Buku Tamu (/wishes)</span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Aksi Cepat"
              className="mt-1 px-2 py-1.5 text-xs font-semibold text-fg-muted"
            >
              <Command.Item
                onSelect={() => {
                  toggleMode();
                  setOpen(false);
                }}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
              >
                {isOfficial ? (
                  <Sparkles className="h-4 w-4 text-amber-500" />
                ) : (
                  <Briefcase className="h-4 w-4 text-sky-500" />
                )}
                <span>
                  Beralih ke Mode{" "}
                  {isOfficial ? "After-Hours (Gelap & Candid)" : "Official (Korporat BPS)"}
                </span>
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="12 Anggota MagangHub BPS Karo"
              className="mt-1 px-2 py-1.5 text-xs font-semibold text-fg-muted"
            >
              {members.map((m) => (
                <Command.Item
                  key={m.id}
                  value={`${m.name} ${m.division} ${m.officialRole} ${m.nickname}`}
                  onSelect={() => navigate(`/team/${m.slug}`)}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{m.name}</span>
                    <span className="text-xs text-fg-muted">{m.officialRole}</span>
                  </div>
                  <span className="rounded-full border border-line bg-subtle px-2 py-0.5 text-[11px] text-fg-secondary">
                    {m.division}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Proyek & Output Kerja"
              className="mt-1 px-2 py-1.5 text-xs font-semibold text-fg-muted"
            >
              {projects.map((p) => (
                <Command.Item
                  key={p.id}
                  value={`${p.title} ${p.category} ${p.division}`}
                  onSelect={() => navigate(`/works?focus=${p.slug}`)}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-fg aria-selected:bg-subtle cursor-pointer"
                >
                  <span className="truncate font-medium">{p.title}</span>
                  <span className="shrink-0 text-[11px] text-fg-muted">
                    {p.category}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-line bg-subtle/60 px-4 py-2 text-[11px] text-fg-muted">
            <span>Gunakan panah ↑↓ dan Enter untuk navigasi</span>
            <span>ESC untuk menutup</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
