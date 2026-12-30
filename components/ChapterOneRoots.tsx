"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Feather, Bookmark, ArrowRight } from "lucide-react";
import type { TourChapter } from "@/types/portfolio";

interface ChapterOneProps {
  chapter: TourChapter;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ChapterOneRoots({ chapter }: ChapterOneProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMilestone =
    chapter.milestones[selectedIdx] ?? chapter.milestones[0];

  return (
    <section
      id="chapter-01"
      className="relative bg-vellum-warm text-[#1F1A16] py-20 sm:py-28 border-b border-[#1F1A16]/15 overflow-hidden"
    >
      {/* Artistic Woodcut River-Delta & Root SVG Storytelling Background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[520px] text-[#1F1A16]/[0.08]"
        viewBox="0 0 520 420"
        fill="none"
      >
        <motion.path
          d="M460 410 C 420 310, 350 260, 290 190 C 240 130, 220 70, 235 15"
          stroke="currentColor"
          strokeWidth="1.6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <motion.path
          d="M340 245 C 260 235, 190 250, 120 305"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
        />
        <motion.path
          d="M290 190 C 340 140, 410 120, 480 95"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
        />
        <motion.path
          d="M250 135 C 180 120, 130 90, 85 50"
          stroke="#9E5B1B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
        />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9E5B1B]">
            <Feather className="w-4 h-4" />
            <span>03B · Early Micro-Ventures & Origin</span>
          </div>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#181512]">
            {chapter.title}
          </h2>
          <p className="mt-2 font-mono text-sm text-[#1F1A16]/70">
            {chapter.subtitle}
          </p>
        </div>

        {/* Interactive Specimen Selector (Show, Don't Tell) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clickable Specimen Index */}
          <div className="lg:col-span-5 space-y-2.5">
            {chapter.milestones.map((m, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left rounded-2xl px-5 py-4 transition-all flex items-center justify-between gap-4 border ${
                    active
                      ? "bg-[#181512] text-[#EDE8DF] border-[#181512] shadow-xl translate-x-1"
                      : "bg-[#F4EFE6]/85 text-[#1F1A16] border-[#1F1A16]/15 hover:border-[#9E5B1B]"
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-xs ${
                        active ? "text-[#D48C3B]" : "text-[#2D4739]"
                      }`}
                    >
                      {m.year} · {m.tag}
                    </span>
                    <p className="mt-0.5 font-serif text-lg font-medium">
                      {m.title}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active ? "text-[#D48C3B] translate-x-1" : "opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Large Focal Specimen Card + Marginalia */}
          <div className="lg:col-span-7 space-y-5">
            <AnimatePresence mode="wait">
              {activeMilestone ? (
                <motion.div
                  key={activeMilestone.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="rounded-3xl border border-[#1F1A16]/20 bg-[#181512] text-[#EDE8DF] p-7 sm:p-9 shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE8DF]/12 pb-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#D48C3B]">
                      SPECIMEN {String(selectedIdx + 1).padStart(2, "0")} /{" "}
                      {String(chapter.milestones.length).padStart(2, "0")}
                    </span>
                    <span className="rounded-full bg-[#2D4739] px-3.5 py-1 font-mono text-xs text-[#EDE8DF]">
                      {activeMilestone.year}
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs uppercase tracking-wider text-[#7BC49A]">
                    {activeMilestone.tag}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#EDE8DF]">
                    {activeMilestone.title}
                  </h3>
                  <p className="mt-4 text-base sm:text-lg text-[#EDE8DF]/80 leading-relaxed">
                    {activeMilestone.detail}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Concise INTJ Marginalia */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {chapter.marginalia.map((note, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border-l-4 border-[#9E5B1B] bg-[#F4EFE6]/90 px-5 py-4 text-sm font-mono text-[#1F1A16]/85 leading-relaxed shadow-sm"
                >
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#9E5B1B] font-semibold block mb-1.5">
                    <Bookmark className="w-3.5 h-3.5" />
                    Field Note 0{idx + 1}
                  </span>
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
