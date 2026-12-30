"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  MessageCircle,
  CheckCircle2,
  Cpu,
  CloudRain,
} from "lucide-react";
import type { CapabilityItem, HeroData, TourChapter } from "@/types/portfolio";

interface ChapterFourProps {
  chapter: TourChapter;
  capabilities: CapabilityItem[];
  hero: HeroData;
}

const CATEGORIES = [
  "All",
  "Research & Mentorship",
  "DSAT / IELTS / Academic Tutoring",
  "AI / ML & Automation",
  "Weather & Drainage Systems",
  "Business & Investor Consultancy",
] as const;

export function ChapterFourFrontier({
  chapter,
  capabilities,
  hero,
}: ChapterFourProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? capabilities
      : capabilities.filter((c) => c.category === activeCategory);

  const buildWhatsAppLink = (prefill: string) =>
    `${hero.whatsappUrl}?text=${encodeURIComponent(prefill)}`;

  return (
    <section
      id="chapter-04"
      className="relative bg-[#121312] bg-telemetry-grid text-[#ECE8E1] py-20 sm:py-28 border-b border-[#ECE8E1]/10 overflow-hidden"
    >
      {/* Subtle Topographic / Flow Lines SVG */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[360px] w-[540px] text-[#ECE8E1]/[0.05]"
        viewBox="0 0 540 360"
        fill="none"
      >
        <path
          d="M0 90 C 120 40, 220 140, 340 80 C 430 35, 490 95, 540 70"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0 150 C 140 100, 240 200, 360 135 C 450 90, 500 155, 540 130"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M0 210 C 150 160, 260 260, 380 190 C 460 145, 510 210, 540 185"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C47D2B]">
              <Activity className="w-3.5 h-3.5" />
              <span>{chapter.eyebrow}</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#ECE8E1]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-xs text-[#ECE8E1]/65">
              {chapter.subtitle}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#ECE8E1]/80 leading-relaxed max-w-2xl">
              {chapter.summary}
            </p>
          </div>

          {/* Active R&D Focus Telemetry Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#ECE8E1]/12 bg-[#1A1C1A] p-4">
              <CloudRain className="w-4 h-4 text-[#C47D2B]" />
              <p className="mt-2 font-mono text-xs font-semibold text-[#ECE8E1]">
                Weather & Flood-Gate R&D
              </p>
              <p className="mt-1 text-xs text-[#ECE8E1]/65 leading-relaxed">
                Feeding meteorological data into ML forecasting and city drainage
                sluice-gate scheduling.
              </p>
            </div>
            <div className="rounded-2xl border border-[#ECE8E1]/12 bg-[#1A1C1A] p-4">
              <Cpu className="w-4 h-4 text-[#2D4739]" />
              <p className="mt-2 font-mono text-xs font-semibold text-[#ECE8E1]">
                AI / ML & Automation
              </p>
              <p className="mt-1 text-xs text-[#ECE8E1]/65 leading-relaxed">
                Domain data curation, predictive pipelines, and operational
                consultancy.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Marginalia */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          {chapter.marginalia.map((note, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#ECE8E1]/10 bg-[#181A18] px-4 py-3 font-mono text-xs text-[#ECE8E1]/75"
            >
              {note}
            </div>
          ))}
        </div>

        {/* Capability Filter Matrix */}
        <div className="mt-12">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-mono transition-colors ${
                    active
                      ? "text-[#121312] font-semibold"
                      : "border border-[#ECE8E1]/18 text-[#ECE8E1]/75 hover:border-[#C47D2B] hover:text-[#ECE8E1]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="frontier-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#ECE8E1]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((cap) => (
                <motion.div
                  key={cap.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-[#ECE8E1]/12 bg-[#181A18] p-5 flex flex-col justify-between hover:border-[#C47D2B]/60 transition-colors will-change-transform"
                >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#C47D2B]">
                    {cap.category}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#ECE8E1]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#ECE8E1]/75 leading-relaxed">
                    {cap.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {cap.deliverables.map((d, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-[#ECE8E1]/80"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D4739] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-[#ECE8E1]/10">
                  <a
                    href={buildWhatsAppLink(cap.whatsappPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2D4739] px-4 py-2.5 text-xs font-mono font-medium text-[#ECE8E1] hover:bg-[#3A5A48] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
