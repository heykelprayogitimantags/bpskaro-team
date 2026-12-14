"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { ModeToggle } from "@/components/layout/ModeToggle";
import { useMode } from "@/components/providers/ModeProvider";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/team", label: "Tim (12)" },
  { href: "/works", label: "Karya" },
  { href: "/memories", label: "Kenangan" },
  { href: "/wishes", label: "Wall of Wishes" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isOfficial } = useMode();

  const openCommandMenu = () => {
    window.dispatchEvent(new Event("open-command-menu"));
  };

  return (
    <header className="glass-nav sticky top-0 z-40 w-full no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex items-center justify-center rounded-xl border border-line bg-surface/90 px-2.5 py-1.5 shadow-sm transition-transform group-hover:scale-[1.02]">
            <BrandLogo variant="emblems" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight text-fg leading-none">
              MagangHub <span className="text-accent">BPS Karo</span>
            </span>
            <span className="text-[11px] font-medium text-fg-muted mt-0.5">
              {isOfficial ? "Official Showcase · MHB 1211" : "After-Hours · MHB 1211"}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent/10 text-accent font-semibold"
                    : "text-fg-secondary hover:bg-subtle hover:text-fg"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandMenu}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-line bg-subtle px-3 py-1.5 text-xs font-medium text-fg-secondary hover:border-accent/40 hover:text-fg transition-colors cursor-pointer"
            title="Cari cepat (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Cari...</span>
            <kbd className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted border border-line">
              Ctrl K
            </kbd>
          </button>

          <div className="hidden sm:block">
            <ModeToggle />
          </div>
          <div className="sm:hidden">
            <ModeToggle compact />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-subtle text-fg cursor-pointer"
            aria-label="Toggle menu navigasi"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-surface px-4 py-3 space-y-1">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block rounded-xl px-3 py-2.5 text-sm font-medium",
                  active
                    ? "bg-accent/10 text-accent font-semibold"
                    : "text-fg-secondary hover:bg-subtle hover:text-fg"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openCommandMenu();
            }}
            className="mt-2 flex w-full items-center gap-2 rounded-xl border border-line bg-subtle px-3 py-2 text-xs font-medium text-fg-secondary"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Buka Quick Search (Ctrl + K)</span>
          </button>
        </div>
      )}
    </header>
  );
}
