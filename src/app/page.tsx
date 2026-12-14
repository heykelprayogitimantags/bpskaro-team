import { HeroSection } from "@/components/sections/HeroSection";
import { KaroMap } from "@/components/sections/KaroMap";
import { MetricsCounter } from "@/components/sections/MetricsCounter";
import { SquadPreview } from "@/components/sections/SquadPreview";
import { WorksPreview } from "@/components/sections/WorksPreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MetricsCounter />
      <SquadPreview />
      <WorksPreview />
      <KaroMap />
    </>
  );
}
