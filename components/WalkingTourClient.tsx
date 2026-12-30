"use client";

import { MotionConfig } from "framer-motion";
import type { PortfolioData } from "@/types/portfolio";
import { GlobalCursorLight } from "./GlobalCursorLight";
import { TourProgressRail } from "./TourProgressRail";
import { HeroSection } from "./HeroSection";
import { PapersShowcase } from "./PapersShowcase";
import { ChapterThreeVentures } from "./ChapterThreeVentures";
import { AcademicsSection } from "./AcademicsSection";
import { ChapterFourFrontier } from "./ChapterFourFrontier";
import { ChapterOneRoots } from "./ChapterOneRoots";
import { FieldLedgerBook } from "./FieldLedgerBook";
import { SiteFooter } from "./SiteFooter";

interface WalkingTourClientProps {
  data: PortfolioData;
}

export function WalkingTourClient({ data }: WalkingTourClientProps) {
  const ch1 = data.chapters[0];
  const ch3 = data.chapters[2];
  const ch4 = data.chapters[3];

  return (
    <MotionConfig reducedMotion="user">
      <GlobalCursorLight />
      <TourProgressRail />
      <main className="flex-1">
        {/* 00. Hero + Top-Right Physics Collar Card */}
        <HeroSection hero={data.hero} />

        {/* 01. Published Papers Showcase */}
        <PapersShowcase publications={data.publications} />

        {/* 02. Businesses & Ventures */}
        {ch3 ? (
          <ChapterThreeVentures chapter={ch3} ventures={data.ventures} />
        ) : null}

        {/* 03. Academics, Honors, Societies & References (Always Visible) */}
        <AcademicsSection
          education={data.education}
          honors={data.honors}
          clubs={data.clubs}
          references={data.references}
        />

        {/* 04. Projects, Active R&D & Early Micro-Ventures */}
        {ch4 ? (
          <ChapterFourFrontier
            chapter={ch4}
            capabilities={data.capabilities}
            hero={data.hero}
          />
        ) : null}
        {ch1 ? <ChapterOneRoots chapter={ch1} /> : null}

        {/* 05. Alman's Diary & Trajectory Predictor */}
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
