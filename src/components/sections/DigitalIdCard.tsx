"use client";

import { useState } from "react";
import { Check, Copy, MapPin, Printer, ShieldCheck } from "lucide-react";
import { useMode } from "@/components/providers/ModeProvider";
import { Badge } from "@/components/ui/Badge";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { MemberAvatar } from "@/components/ui/MemberAvatar";
import type { Member } from "@/types";

export function DigitalIdCard({ member }: { member: Member }) {
  const { isOfficial } = useMode();
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-4">
      {/* ID Card Visual */}
      <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-surface via-surface to-subtle p-6 shadow-xl">
        {/* Top Accent Strip */}
        <div
          className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#005B9F] via-[#0088CC] to-amber-500"
          aria-hidden="true"
        />

        <div className="mt-1 flex items-center justify-between gap-2 border-b border-line pb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg border border-line bg-subtle/70 px-2 py-1">
              <BrandLogo variant="emblems" className="[&_img]:h-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                BPS Karo · MHB 1211
              </p>
              <p className="text-[11px] font-semibold text-fg-secondary">
                Cohort ID Card
              </p>
            </div>
          </div>
          <Badge variant="accent">
            <ShieldCheck className="h-3 w-3" />
            Verified
          </Badge>
        </div>

        <div className="mt-5 flex flex-col items-center text-center">
          <MemberAvatar member={member} size="xl" />
          <h2 className="mt-4 text-xl font-extrabold text-fg">{member.name}</h2>
          <p className="mt-1 text-xs font-semibold text-accent">
            {isOfficial ? member.officialRole : member.afterHoursTitle}
          </p>
          <p className="mt-1 text-xs text-fg-muted">{member.division}</p>
        </div>

        <div className="mt-5 space-y-2 rounded-2xl border border-line bg-subtle/70 p-4 text-xs">
          <div className="flex justify-between gap-2">
            <span className="text-fg-muted">ID Badge</span>
            <span className="font-mono font-bold text-fg">
              {member.idBadgeNumber}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-fg-muted">Institusi</span>
            <span className="font-medium text-fg text-right">
              {member.university}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-fg-muted">Program Studi</span>
            <span className="font-medium text-fg text-right">
              {member.major}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-fg-muted">Asal Daerah</span>
            <span className="inline-flex items-center gap-1 font-medium text-fg">
              <MapPin className="h-3 w-3 text-accent" />
              {member.hometown}
            </span>
          </div>
        </div>

        {/* Minimalist Verification Matrix Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <div className="text-[10px] font-mono text-fg-muted space-y-0.5">
            <p>PORTFOLIO: /team/{member.slug}</p>
            <p>LOC: KABANJAHE · SUMATERA UTARA</p>
          </div>
          <svg
            width="42"
            height="42"
            viewBox="0 0 42 42"
            className="text-fg rounded-lg border border-line bg-surface p-1"
            aria-label="Badge QR pattern"
          >
            <rect x="3" y="3" width="12" height="12" fill="currentColor" />
            <rect x="6" y="6" width="6" height="6" fill="var(--bg-surface)" />
            <rect x="27" y="3" width="12" height="12" fill="currentColor" />
            <rect x="30" y="6" width="6" height="6" fill="var(--bg-surface)" />
            <rect x="3" y="27" width="12" height="12" fill="currentColor" />
            <rect x="6" y="30" width="6" height="6" fill="var(--bg-surface)" />
            <rect x="19" y="5" width="4" height="4" fill="currentColor" />
            <rect x="19" y="13" width="4" height="8" fill="currentColor" />
            <rect x="5" y="19" width="8" height="4" fill="currentColor" />
            <rect x="27" y="19" width="12" height="4" fill="currentColor" />
            <rect x="19" y="27" width="8" height="4" fill="currentColor" />
            <rect x="31" y="27" width="8" height="12" fill="currentColor" />
            <rect x="19" y="35" width="8" height="4" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Share Actions */}
      <div className="grid grid-cols-2 gap-2.5 no-print">
        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={handleCopyUrl}
          className="w-full"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Link Tersalin!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Salin Link CV
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => window.print()}
          className="w-full"
        >
          <Printer className="h-3.5 w-3.5" />
          Cetak ID Card
        </Button>
      </div>
    </div>
  );
}
