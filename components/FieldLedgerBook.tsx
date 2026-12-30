"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  AlertTriangle,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import type { HeroData, LedgerPage, PredictorConfig } from "@/types/portfolio";

interface FieldLedgerBookProps {
  pages: LedgerPage[];
  predictor: PredictorConfig;
  hero: HeroData;
}

export function FieldLedgerBook({
  pages,
  predictor,
  hero,
}: FieldLedgerBookProps) {
  const totalSpreads = pages.length + 1; // 4 ledger spreads + 1 predictor spread
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const [horizonId, setHorizonId] = useState(
    predictor.horizons[0]?.id ?? "h-90d"
  );
  const [constraintId, setConstraintId] = useState(
    predictor.constraints[0]?.id ?? "c-capital"
  );
  const [pathwayId, setPathwayId] = useState(
    predictor.pathways[0]?.id ?? "p-research"
  );

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= totalSpreads) return;
      setDirection(next > spreadIndex ? 1 : -1);
      setSpreadIndex(next);
    },
    [spreadIndex, totalSpreads]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") goTo(spreadIndex + 1);
      if (e.key === "ArrowLeft") goTo(spreadIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, spreadIndex]);

  const activeHorizon =
    predictor.horizons.find((h) => h.id === horizonId) ?? predictor.horizons[0];
  const activeConstraint =
    predictor.constraints.find((c) => c.id === constraintId) ??
    predictor.constraints[0];
  const activePathway =
    predictor.pathways.find((p) => p.id === pathwayId) ?? predictor.pathways[0];

  const isPredictorSpread = spreadIndex === pages.length;
  const currentPage = !isPredictorSpread ? pages[spreadIndex] : null;

  return (
    <section
      id="field-ledger"
      className="relative bg-[#EFECE6] text-[#2A241E] py-20 sm:py-28 border-b border-[#2A241E]/12"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C47D2B]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Chapter 05 · Field Ledger</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#181512]">
              The Field Ledger
            </h2>
            <p className="mt-1 text-sm text-[#2A241E]/75">
              Unvarnished notes on friction, seams, and building without a fixed
              map. Flip with arrows, clicks, or swipe.
            </p>
          </div>

          <div className="font-mono text-xs text-[#2A241E]/65">
            Spread {String(spreadIndex + 1).padStart(2, "0")} /{" "}
            {String(totalSpreads).padStart(2, "0")}
          </div>
        </div>

        {/* Spread selector pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {pages.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`rounded-full px-3 py-1.5 text-xs font-mono transition-colors ${
                spreadIndex === idx
                  ? "bg-[#181512] text-[#F7F3EB]"
                  : "border border-[#2A241E]/15 bg-[#F7F3EB]/70 text-[#2A241E]/75 hover:border-[#C47D2B]"
              }`}
            >
              {p.pageNumber} · {p.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(pages.length)}
            className={`rounded-full px-3 py-1.5 text-xs font-mono transition-colors ${
              isPredictorSpread
                ? "bg-[#2D4739] text-[#F7F3EB]"
                : "border border-[#2D4739]/30 bg-[#F7F3EB]/70 text-[#2D4739] hover:bg-[#2D4739]/10"
            }`}
          >
            05 · Trajectory Predictor
          </button>
        </div>

        {/* Book Shell with Page-Edge Thickness */}
        <div className="relative">
          {/* Layered paper stack edges */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-2 inset-x-3 h-4 rounded-b-2xl border border-[#2A241E]/15 bg-[#E6E0D4]"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-3.5 inset-x-6 h-4 rounded-b-2xl border border-[#2A241E]/12 bg-[#DDD6C7]"
          />

          {/* Active Book Spread */}
          <div
            className="relative overflow-hidden rounded-2xl border border-[#2A241E]/20 bg-[#F7F3EB] shadow-[0_24px_60px_-20px_rgba(24,21,18,0.25)] min-h-[430px]"
            style={{ perspective: 1200 }}
          >
            {/* Center Spine Gutter (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#2A241E]/15 to-transparent z-10"
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={spreadIndex}
                custom={direction}
                drag={isPredictorSpread ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) goTo(spreadIndex + 1);
                  else if (info.offset.x > 60) goTo(spreadIndex - 1);
                }}
                initial={{
                  opacity: 0,
                  x: direction > 0 ? 48 : -48,
                  rotateY: direction > 0 ? 10 : -10,
                }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{
                  opacity: 0,
                  x: direction > 0 ? -48 : 48,
                  rotateY: direction > 0 ? -10 : 10,
                }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: direction > 0 ? "left center" : "right center",
                  transformStyle: "preserve-3d",
                }}
                className="p-6 sm:p-10 will-change-transform"
              >
                {currentPage ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
                    {/* Left Page */}
                    <div>
                      <span className="font-mono text-xs text-[#C47D2B]">
                        ENTRY {currentPage.pageNumber}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#181512]">
                        {currentPage.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#2D4739]">
                        {currentPage.subtitle}
                      </p>

                      <div className="mt-6 rounded-xl border-l-2 border-[#C47D2B] bg-[#EFECE6]/75 p-4 font-mono text-xs text-[#2A241E]/80 leading-relaxed">
                        {currentPage.fieldNote}
                      </div>
                    </div>

                    {/* Right Page */}
                    <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#2A241E]/85">
                      {currentPage.paragraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Final Spread: Interactive Trajectory & Readiness Predictor */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-5 space-y-5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2D4739]">
                          <SlidersHorizontal className="w-3.5 h-3.5" />
                          <span>INTERACTIVE DIAGNOSTIC</span>
                        </span>
                        <h3 className="mt-1 font-serif text-2xl font-medium text-[#181512]">
                          Trajectory & Readiness Predictor
                        </h3>
                        <p className="mt-1 text-xs text-[#2A241E]/75">
                          Pick your horizon, primary bottleneck, and pathway to
                          generate an actionable field brief.
                        </p>
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-[#2A241E]/70 mb-1.5">
                          1. Horizon
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {predictor.horizons.map((h) => (
                            <button
                              key={h.id}
                              type="button"
                              onClick={() => setHorizonId(h.id)}
                              className={`rounded-lg px-3 py-1.5 text-xs font-mono transition-colors ${
                                horizonId === h.id
                                  ? "bg-[#181512] text-[#F7F3EB]"
                                  : "border border-[#2A241E]/15 bg-white/70 text-[#2A241E]"
                              }`}
                            >
                              {h.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-[#2A241E]/70 mb-1.5">
                          2. Constraint / Bottleneck
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {predictor.constraints.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => setConstraintId(c.id)}
                              className={`rounded-lg px-3 py-1.5 text-xs font-mono transition-colors ${
                                constraintId === c.id
                                  ? "bg-[#C47D2B] text-[#F7F3EB]"
                                  : "border border-[#2A241E]/15 bg-white/70 text-[#2A241E]"
                              }`}
                            >
                              {c.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] uppercase tracking-wider text-[#2A241E]/70 mb-1.5">
                          3. Pathway
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {predictor.pathways.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setPathwayId(p.id)}
                              className={`rounded-lg px-3 py-1.5 text-xs font-mono transition-colors ${
                                pathwayId === p.id
                                  ? "bg-[#2D4739] text-[#F7F3EB]"
                                  : "border border-[#2A241E]/15 bg-white/70 text-[#2A241E]"
                              }`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Computed Output */}
                    <div className="lg:col-span-7 rounded-2xl border border-[#2A241E]/15 bg-[#EFECE6]/75 p-5 sm:p-6 space-y-5">
                      {activePathway && activeHorizon && activeConstraint ? (
                        <>
                          <div>
                            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2D4739]">
                              <Compass className="w-3.5 h-3.5" />
                              Focus Pillars ({activeHorizon.label})
                            </p>
                            <p className="mt-1 text-xs text-[#2A241E]/70">
                              {activeHorizon.note}
                            </p>
                            <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#181512]">
                              {activePathway.focusPillars.map((pillar, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <span className="font-mono text-[#2D4739]">
                                    0{i + 1}.
                                  </span>
                                  <span>{pillar}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl border border-[#C47D2B]/35 bg-[#C47D2B]/10 p-3.5">
                            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C47D2B]">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              Risk / Bug Check: {activeConstraint.label}
                            </p>
                            <p className="mt-1 text-xs text-[#2A241E]/85 leading-relaxed">
                              {activeConstraint.riskNote}
                            </p>
                          </div>

                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-wider text-[#181512]/70">
                              Immediate Next Steps
                            </p>
                            <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-[#2A241E]/90">
                              {activePathway.nextSteps.map((step, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <ArrowRight className="w-3.5 h-3.5 text-[#C47D2B] shrink-0 mt-1" />
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-2 flex justify-end">
                            <a
                              href={`${hero.whatsappUrl}?text=${encodeURIComponent(
                                `Hi Alman, I ran the Trajectory Predictor (${activeHorizon.label} / ${activeConstraint.label} / ${activePathway.label}) and would like to connect.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-[#181512] px-4 py-2 text-xs font-mono text-[#F7F3EB] hover:bg-[#2D4739] transition-colors"
                            >
                              <span>Send Brief via WhatsApp</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </>
                      ) : null}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Book Footer Navigation Controls */}
        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => goTo(spreadIndex - 1)}
            disabled={spreadIndex === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2A241E]/20 bg-[#F7F3EB] px-4 py-2 text-xs font-mono text-[#2A241E] disabled:opacity-40 hover:border-[#181512] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Page</span>
          </button>

          <button
            type="button"
            onClick={() => goTo(spreadIndex + 1)}
            disabled={spreadIndex === totalSpreads - 1}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#181512] px-4 py-2 text-xs font-mono text-[#F7F3EB] disabled:opacity-40 hover:bg-[#2D4739] transition-colors"
          >
            <span>Next Page</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
