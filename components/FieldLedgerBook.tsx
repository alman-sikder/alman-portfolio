"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  AlertTriangle,
  ArrowRight,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { HeroData, LedgerPage, PredictorConfig } from "@/types/portfolio";
import { SnowfallOverlay } from "./SnowfallOverlay";

interface FieldLedgerBookProps {
  pages: LedgerPage[];
  predictor: PredictorConfig;
  hero: HeroData;
}

function playPageTurnSound(audioCtxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const duration = 0.22;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      // Crisp paper rustle envelope: quick swell then soft tail
      const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.7);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2800, ctx.currentTime + duration);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

export function FieldLedgerBook({
  pages,
  predictor,
  hero,
}: FieldLedgerBookProps) {
  const totalSpreads = pages.length + 1;
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [flippingKey, setFlippingKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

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
      if (next < 0 || next >= totalSpreads || next === spreadIndex) return;
      setDirection(next > spreadIndex ? 1 : -1);
      setFlippingKey((k) => k + 1);
      setSpreadIndex(next);
      if (soundEnabled) {
        playPageTurnSound(audioCtxRef);
      }
    },
    [spreadIndex, totalSpreads, soundEnabled]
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
      id="diary"
      className="relative bg-[#141210] text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/10 overflow-hidden"
    >
      {/* Interactive Dark-Region Snowfall */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-0 opacity-65">
        <SnowfallOverlay height={130} density={30} />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D48C3B]">
              <BookOpen className="w-4 h-4" />
              <span>05 · Personal Notes</span>
            </div>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
              Alman&apos;s Diary
            </h2>
            <p className="mt-1 font-mono text-xs text-[#EDE8DF]/60">
              Click the right page to turn forward, left page to turn back
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE8DF]/20 bg-[#221D18] px-3.5 py-1.5 text-xs font-mono text-[#EDE8DF]/80 hover:border-[#D48C3B]"
              title="Toggle page flip sound"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#D48C3B]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#EDE8DF]/45" />
              )}
              <span>{soundEnabled ? "Sound On" : "Muted"}</span>
            </button>

            <span className="font-mono text-xs sm:text-sm text-[#EDE8DF]/70">
              {String(spreadIndex + 1).padStart(2, "0")} /{" "}
              {String(totalSpreads).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Spread Tabs */}
        <div className="flex flex-wrap gap-2 mb-7">
          {pages.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`rounded-full px-4 py-2 text-xs font-mono transition-colors ${
                spreadIndex === idx
                  ? "bg-[#D48C3B] text-[#171411] font-semibold"
                  : "border border-[#EDE8DF]/18 bg-[#221D18] text-[#EDE8DF]/75 hover:border-[#D48C3B]"
              }`}
            >
              {p.pageNumber} · {p.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(pages.length)}
            className={`rounded-full px-4 py-2 text-xs font-mono transition-colors ${
              isPredictorSpread
                ? "bg-[#4D7C62] text-[#111211] font-semibold"
                : "border border-[#4D7C62]/45 bg-[#221D18] text-[#7BC49A] hover:bg-[#4D7C62]/20"
            }`}
          >
            05 · Trajectory Predictor
          </button>
        </div>

        {/* Leather-Bound Hardcover Book Frame */}
        <div className="rounded-[28px] bg-[#2C2119] p-3 sm:p-5 shadow-[0_35px_80px_-20px_rgba(0,0,0,0.85)] border border-[#D48C3B]/25">
          <div className="relative rounded-2xl bg-[#D8CEBC] p-1 sm:p-1.5 shadow-inner">
            <div
              className="relative overflow-hidden rounded-xl bg-[#F4ECE0] text-[#1F1A16] min-h-[460px]"
              style={{ perspective: 1800 }}
            >
              {/* Center Spine Gutter */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-transparent via-[#1F1A16]/[0.15] to-transparent pointer-events-none z-20"
              />

              {/* Left / Right Clickable Page-Turn Hotspots (on Diary spreads) */}
              {!isPredictorSpread ? (
                <>
                  <button
                    type="button"
                    aria-label="Previous diary page"
                    onClick={() => goTo(spreadIndex - 1)}
                    disabled={spreadIndex === 0}
                    className="hidden md:block absolute inset-y-0 left-0 w-1/2 z-10 cursor-w-resize disabled:cursor-default bg-transparent hover:bg-black/[0.015] transition-colors"
                  />
                  <button
                    type="button"
                    aria-label="Next diary page"
                    onClick={() => goTo(spreadIndex + 1)}
                    disabled={spreadIndex === totalSpreads - 1}
                    className="hidden md:block absolute inset-y-0 right-0 w-1/2 z-10 cursor-e-resize disabled:cursor-default bg-transparent hover:bg-black/[0.015] transition-colors"
                  />
                </>
              ) : null}

              {/* Hinged 3D Turning Page Leaf */}
              <AnimatePresence>
                {flippingKey > 0 ? (
                  <motion.div
                    key={`leaf-${flippingKey}`}
                    aria-hidden="true"
                    initial={{
                      rotateY: direction > 0 ? 0 : -180,
                      opacity: 0.92,
                    }}
                    animate={{
                      rotateY: direction > 0 ? -180 : 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                    }}
                    className="hidden md:block pointer-events-none absolute inset-y-0 left-1/2 right-0 bg-gradient-to-r from-[#E3D8C6] to-[#F7F1E7] shadow-2xl z-30 border-l border-[#1F1A16]/15 will-change-transform"
                  />
                ) : null}
              </AnimatePresence>

              {/* Active Spread Content */}
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={spreadIndex}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 22 : -22 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -22 : 22 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative p-6 sm:p-10 md:p-12"
                >
                  {currentPage ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-start">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#9E5B1B]">
                          DIARY ENTRY {currentPage.pageNumber}
                        </span>
                        <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#181512]">
                          {currentPage.title}
                        </h3>
                        <p className="mt-3 text-base font-medium text-[#2D4739]">
                          {currentPage.subtitle}
                        </p>

                        <div className="mt-7 rounded-2xl border-l-4 border-[#9E5B1B] bg-[#E7DEC9] p-4 font-mono text-xs sm:text-sm text-[#1F1A16]/85 leading-relaxed">
                          {currentPage.fieldNote}
                        </div>
                      </div>

                      <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#1F1A16]/90 font-serif">
                        {currentPage.paragraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Final Spread: Trajectory & Readiness Predictor */
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-5 space-y-5">
                        <div>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2D4739] font-semibold">
                            <SlidersHorizontal className="w-4 h-4" />
                            <span>TRAJECTORY DIAGNOSTIC</span>
                          </span>
                          <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#181512]">
                            Readiness Predictor
                          </h3>
                        </div>

                        <div>
                          <label className="block font-mono text-xs uppercase tracking-wider text-[#1F1A16]/70 mb-2">
                            1. Horizon
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {predictor.horizons.map((h) => (
                              <button
                                key={h.id}
                                type="button"
                                onClick={() => setHorizonId(h.id)}
                                className={`rounded-xl px-3.5 py-2 text-xs font-mono transition-colors ${
                                  horizonId === h.id
                                    ? "bg-[#181512] text-[#EDE8DF]"
                                    : "border border-[#1F1A16]/20 bg-white/75 text-[#1F1A16]"
                                }`}
                              >
                                {h.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-xs uppercase tracking-wider text-[#1F1A16]/70 mb-2">
                            2. Bottleneck
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {predictor.constraints.map((c) => (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => setConstraintId(c.id)}
                                className={`rounded-xl px-3.5 py-2 text-xs font-mono transition-colors ${
                                  constraintId === c.id
                                    ? "bg-[#9E5B1B] text-[#EDE8DF]"
                                    : "border border-[#1F1A16]/20 bg-white/75 text-[#1F1A16]"
                                }`}
                              >
                                {c.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-xs uppercase tracking-wider text-[#1F1A16]/70 mb-2">
                            3. Pathway
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {predictor.pathways.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => setPathwayId(p.id)}
                                className={`rounded-xl px-3.5 py-2 text-xs font-mono transition-colors ${
                                  pathwayId === p.id
                                    ? "bg-[#2D4739] text-[#EDE8DF]"
                                    : "border border-[#1F1A16]/20 bg-white/75 text-[#1F1A16]"
                                }`}
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-7 rounded-2xl border border-[#1F1A16]/15 bg-[#E7DEC9] p-6 space-y-5">
                        {activePathway && activeHorizon && activeConstraint ? (
                          <>
                            <div>
                              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#2D4739] font-semibold">
                                <Compass className="w-4 h-4" />
                                Focus Pillars ({activeHorizon.label})
                              </p>
                              <ul className="mt-3 space-y-2 text-sm text-[#181512]">
                                {activePathway.focusPillars.map((pillar, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="font-mono font-semibold text-[#2D4739]">
                                      0{i + 1}.
                                    </span>
                                    <span>{pillar}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="rounded-xl border border-[#9E5B1B]/40 bg-[#9E5B1B]/12 p-4">
                              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#9E5B1B] font-semibold">
                                <AlertTriangle className="w-4 h-4" />
                                Risk Check: {activeConstraint.label}
                              </p>
                              <p className="mt-1 text-sm text-[#1F1A16]/85">
                                {activeConstraint.riskNote}
                              </p>
                            </div>

                            <div>
                              <p className="font-mono text-xs uppercase tracking-wider text-[#181512]/70 font-semibold">
                                Immediate Next Steps
                              </p>
                              <ul className="mt-2 space-y-2 text-sm text-[#1F1A16]">
                                {activePathway.nextSteps.map((step, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <ArrowRight className="w-4 h-4 text-[#9E5B1B] shrink-0 mt-0.5" />
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-2 flex justify-end">
                              <a
                                href={`${hero.whatsappUrl}?text=${encodeURIComponent(
                                  `Hi Alman, I ran the Trajectory Predictor (${activeHorizon.label} / ${activeConstraint.label} / ${activePathway.label}).`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-[#181512] px-5 py-2.5 text-xs font-mono text-[#EDE8DF] hover:bg-[#2D4739] transition-colors"
                              >
                                <span>Send Brief via WhatsApp</span>
                                <ArrowRight className="w-4 h-4" />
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
        </div>

        {/* Book Page-Turn Controls */}
        <div className="mt-7 flex items-center justify-between">
          <button
            type="button"
            onClick={() => goTo(spreadIndex - 1)}
            disabled={spreadIndex === 0}
            className="inline-flex items-center gap-2 rounded-full border border-[#EDE8DF]/20 bg-[#221D18] px-5 py-2.5 text-xs sm:text-sm font-mono text-[#EDE8DF] disabled:opacity-35 hover:border-[#D48C3B] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous Page</span>
          </button>

          <button
            type="button"
            onClick={() => goTo(spreadIndex + 1)}
            disabled={spreadIndex === totalSpreads - 1}
            className="inline-flex items-center gap-2 rounded-full bg-[#D48C3B] px-5 py-2.5 text-xs sm:text-sm font-mono font-semibold text-[#171411] disabled:opacity-35 hover:bg-[#E09B4B] transition-colors"
          >
            <span>Next Page</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
