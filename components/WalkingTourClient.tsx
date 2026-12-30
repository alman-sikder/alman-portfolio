"use client";

import { MotionConfig } from "framer-motion";
import type { PortfolioData } from "@/types/portfolio";
import { TourProgressRail } from "./TourProgressRail";
import { HeroSection } from "./HeroSection";
import { ChapterOneRoots } from "./ChapterOneRoots";
import { ChapterTwoResearch } from "./ChapterTwoResearch";
import { ChapterThreeVentures } from "./ChapterThreeVentures";
import { ChapterFourFrontier } from "./ChapterFourFrontier";
import { FieldLedgerBook } from "./FieldLedgerBook";
import { SiteFooter } from "./SiteFooter";

interface WalkingTourClientProps {
  data: PortfolioData;
}

export function WalkingTourClient({ data }: WalkingTourClientProps) {
  const ch1 = data.chapters[0];
  const ch2 = data.chapters[1];
  const ch3 = data.chapters[2];
  const ch4 = data.chapters[3];

  return (
    <MotionConfig reducedMotion="user">
      <TourProgressRail />
      <main className="flex-1">
        <HeroSection hero={data.hero} />
        {ch1 ? <ChapterOneRoots chapter={ch1} /> : null}
        {ch2 ? (
          <ChapterTwoResearch
            chapter={ch2}
            publications={data.publications}
            honors={data.honors}
            education={data.education}
            clubs={data.clubs}
            references={data.references}
          />
        ) : null}
        {ch3 ? (
          <ChapterThreeVentures
            chapter={ch3}
            hero={data.hero}
            ventures={data.ventures}
          />
        ) : null}
        {ch4 ? (
          <ChapterFourFrontier
            chapter={ch4}
            capabilities={data.capabilities}
            hero={data.hero}
          />
        ) : null}
        <FieldLedgerBook
          pages={data.ledgerPages}
          predictor={data.predictor}
          hero={data.hero}
        />
      </main>
      <SiteFooter hero={data.hero} updatedAt={data.updatedAt} />
    </MotionConfig>
  );
}
