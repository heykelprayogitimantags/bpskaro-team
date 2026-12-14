"use client";

import Image from "next/image";
import { useMode } from "@/components/providers/ModeProvider";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "emblems" | "full";
  className?: string;
}

export function BrandLogo({ variant = "emblems", className }: BrandLogoProps) {
  const { isOfficial } = useMode();

  if (variant === "full") {
    const src = isOfficial
      ? "/images/logo-mhb-full.png"
      : "/images/logo-mhb-full-dark.png";

    return (
      <div className={cn("relative inline-flex items-center select-none", className)}>
        <Image
          src={src}
          alt="Badan Pusat Statistik × Kemnaker — MHB 1211"
          width={855}
          height={452}
          className="h-14 w-auto object-contain sm:h-16"
          priority
        />
      </div>
    );
  }

  const src = isOfficial
    ? "/images/logo-mhb-emblems.png"
    : "/images/logo-mhb-emblems-dark.png";

  return (
    <div className={cn("relative inline-flex items-center select-none", className)}>
      <Image
        src={src}
        alt="BPS × Kemnaker"
        width={816}
        height={286}
        className="h-7 w-auto object-contain"
        priority
      />
    </div>
  );
}
