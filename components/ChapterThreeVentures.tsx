"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Globe,
  Share2,
  TrendingUp,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import type { HeroData, TourChapter, Venture } from "@/types/portfolio";
import { PhysicsCollarCard } from "./PhysicsCollarCard";

interface ChapterThreeProps {
  chapter: TourChapter;
  hero: HeroData;
  ventures: Venture[];
}

export function ChapterThreeVentures({
  chapter,
  hero,
  ventures,
}: ChapterThreeProps) {
  const [viewMode, setViewMode] = useState<"investor" | "student">("investor");

  const scrollToEcosystem = () => {
    const el = document.getElementById("venture-grid");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="chapter-03"
      className="relative bg-[#F7F3EB] text-[#181512] py-20 sm:py-28 border-b border-[#181512]/10 overflow-hidden"
    >
      {/* Soft ambient radial highlights for glass/clay depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C47D2B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-96 w-96 rounded-full bg-[#2D4739]/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        {/* Top split: Narrative + Interactive Physics Collar Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C47D2B]">
              <Layers className="w-3.5 h-3.5" />
              <span>{chapter.eyebrow}</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#181512]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-xs text-[#2D4739]">
              {chapter.subtitle}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#181512]/80 leading-relaxed max-w-2xl">
              {chapter.summary}
            </p>

            {/* Funnel Architecture Strip */}
            <div className="mt-6 clay-card rounded-2xl border border-[#181512]/10 p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#181512]/60 mb-3">
                Multi-Engine Funnel Flow
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="rounded-lg bg-[#181512] text-[#F7F3EB] px-3 py-1.5">
                  Almanacy (Organic Media)
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C47D2B]" />
                <span className="rounded-lg bg-[#2D4739] text-[#F7F3EB] px-3 py-1.5">
                  DSAT · IELTS · ALMA Research
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C47D2B]" />
                <span className="rounded-lg bg-[#C47D2B] text-[#F7F3EB] px-3 py-1.5">
                  Jersey Central (D2C)
                </span>
              </div>
            </div>

            {/* Marginalia */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {chapter.marginalia.map((note, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#181512]/10 bg-white/60 backdrop-blur-sm px-3.5 py-2.5 font-mono text-[11px] text-[#181512]/75"
                >
                  {note}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5">
            <PhysicsCollarCard
              hero={hero}
              onJumpToVentures={scrollToEcosystem}
            />
          </div>
        </div>

        {/* Venture Ecosystem Header + Neumorphic View Toggle */}
        <div
          id="venture-grid"
          className="mt-16 pt-12 border-t border-[#181512]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#2D4739]">
              Active Ventures & Platforms
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#181512]">
              Switch lens to inspect mechanics
            </h3>
          </div>

          <div
            role="group"
            aria-label="Venture perspective toggle"
            className="inline-flex items-center gap-1 rounded-full bg-[#EFE9DD] p-1.5 border border-[#181512]/10 self-start sm:self-auto"
          >
            {(
              [
                { id: "investor", label: "Investor View", Icon: TrendingUp },
                { id: "student", label: "Student View", Icon: GraduationCap },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-mono transition-colors ${
                    active
                      ? "text-[#F7F3EB]"
                      : "text-[#181512]/75 hover:text-[#181512]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="venture-lens-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#181512] shadow-sm"
                    />
                  ) : null}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Venture Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ventures.map((v) => (
            <motion.article
              key={v.id}
              layout
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="clay-card rounded-3xl border border-[#181512]/12 p-6 flex flex-col justify-between will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#2D4739]/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2D4739]">
                    {v.roleTag}
                  </span>
                  <span className="font-mono text-[10px] text-[#C47D2B] uppercase tracking-wider">
                    {v.funnelStage}
                  </span>
                </div>

                <h4 className="mt-4 font-serif text-2xl font-medium text-[#181512]">
                  {v.name}
                </h4>

                <AnimatePresence mode="wait">
                  {viewMode === "investor" ? (
                    <motion.div
                      key="investor"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#181512]/80"
                    >
                      <p>
                        <strong className="font-mono text-[11px] uppercase text-[#181512]">
                          Thesis:{" "}
                        </strong>
                        {v.investorCopy.thesis}
                      </p>
                      <p>
                        <strong className="font-mono text-[11px] uppercase text-[#2D4739]">
                          Mechanics:{" "}
                        </strong>
                        {v.investorCopy.mechanics}
                      </p>
                      <p>
                        <strong className="font-mono text-[11px] uppercase text-[#C47D2B]">
                          Signal:{" "}
                        </strong>
                        {v.investorCopy.signal}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="student"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#181512]/80"
                    >
                      <p>
                        <strong className="font-mono text-[11px] uppercase text-[#181512]">
                          What You Get:{" "}
                        </strong>
                        {v.studentCopy.offer}
                      </p>
                      <p>
                        <strong className="font-mono text-[11px] uppercase text-[#2D4739]">
                          Outcome:{" "}
                        </strong>
                        {v.studentCopy.outcome}
                      </p>
                      <p>
                        <strong className="font-mono text-[11px] uppercase text-[#C47D2B]">
                          Format:{" "}
                        </strong>
                        {v.studentCopy.format}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Clean Icon + Label Action Buttons (Zero Raw URLs) */}
              <div className="mt-6 pt-4 border-t border-[#181512]/10 flex flex-wrap gap-2">
                {v.platformUrl ? (
                  <a
                    href={v.platformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-mono font-medium text-[#181512] hover:bg-[#181512] hover:text-[#F7F3EB] transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{v.platformLabel || "Open Platform"}</span>
                  </a>
                ) : null}

                {v.communityUrl ? (
                  <a
                    href={v.communityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-mono font-medium text-[#2D4739] hover:bg-[#2D4739] hover:text-[#F7F3EB] transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{v.communityLabel || "Community"}</span>
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
