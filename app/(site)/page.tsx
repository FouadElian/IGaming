import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { LatestGames } from "@/components/home/LatestGames";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { StudioProgram } from "@/components/home/StudioProgram";
import { Partners } from "@/components/home/Partners";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <LatestGames />
      <WhatWeDo />
      <StudioProgram />
      <Partners />
    </>
  );
}
