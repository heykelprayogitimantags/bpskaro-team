"use client";

import { useState } from "react";
import Image from "next/image";
import { useMode } from "@/components/providers/ModeProvider";
import { cn, getInitials } from "@/lib/utils";
import type { BPSDivision, Member } from "@/types";

const divisionGradients: Record<
  BPSDivision,
  { official: string; afterHours: string }
> = {
  "Pengolahan & TI": {
    official: "from-[#005B9F] to-[#0088CC]",
    afterHours: "from-sky-500 to-indigo-600",
  },
  "Statistik Sosial": {
    official: "from-[#0369A1] to-[#0EA5E9]",
    afterHours: "from-cyan-500 to-teal-600",
  },
  "Statistik Sosial & Analisis": {
    official: "from-[#0369A1] to-[#0EA5E9]",
    afterHours: "from-cyan-500 to-teal-600",
  },
  "Statistik Produksi": {
    official: "from-[#0F766E] to-[#14B8A6]",
    afterHours: "from-emerald-500 to-amber-500",
  },
  "Statistik Produksi & Distribusi": {
    official: "from-[#0F766E] to-[#14B8A6]",
    afterHours: "from-emerald-500 to-amber-500",
  },
  "Neraca & Analisis": {
    official: "from-[#1D4ED8] to-[#3B82F6]",
    afterHours: "from-amber-500 to-orange-600",
  },
  "Humas & Diseminasi Statistik": {
    official: "from-[#0284C7] to-[#2563EB]",
    afterHours: "from-rose-500 to-amber-500",
  },
  "Subbagian Umum (Keuangan)": {
    official: "from-[#334155] to-[#005B9F]",
    afterHours: "from-amber-500 to-rose-500",
  },
  "Subbagian Umum (Pengelolaan BMN)": {
    official: "from-[#334155] to-[#0284C7]",
    afterHours: "from-indigo-500 to-amber-500",
  },
  Umum: {
    official: "from-[#334155] to-[#005B9F]",
    afterHours: "from-violet-500 to-pink-500",
  },
};

interface MemberAvatarProps {
  member: Member;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function MemberAvatar({
  member,
  size = "md",
  className,
}: MemberAvatarProps) {
  const { isOfficial } = useMode();
  const src = isOfficial ? member.formalAvatar : member.candidAvatar;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const initials = getInitials(member.name);
  const gradient =
    divisionGradients[member.division][isOfficial ? "official" : "afterHours"];

  const sizeClasses = {
    sm: "h-10 w-10 text-xs rounded-xl",
    md: "h-14 w-14 text-base rounded-2xl",
    lg: "h-20 w-20 text-xl rounded-2xl",
    xl: "h-28 w-28 text-3xl rounded-3xl",
  }[size];

  if (src && failedSrc !== src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden border border-line bg-subtle shrink-0",
          sizeClasses,
          className
        )}
      >
        <Image
          key={src}
          src={src}
          alt={member.name}
          fill
          className="object-cover object-top"
          sizes="120px"
          onError={() => setFailedSrc(src)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex items-center justify-center font-bold text-white shadow-inner overflow-hidden shrink-0 bg-gradient-to-br select-none",
        gradient,
        sizeClasses,
        className
      )}
      aria-label={member.name}
    >
      <div
        className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_25%,white,transparent_60%)]"
        aria-hidden="true"
      />
      <span className="relative tracking-wider">{initials}</span>
      <span
        className={cn(
          "absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border-2 border-surface",
          isOfficial ? "bg-sky-200" : "bg-amber-300"
        )}
        title={isOfficial ? "Official Profile" : "After-Hours Candid"}
      />
    </div>
  );
}
