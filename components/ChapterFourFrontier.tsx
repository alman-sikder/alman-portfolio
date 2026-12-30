"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  CloudRain,
  Sliders,
  Info,
} from "lucide-react";
import type { CapabilityItem, HeroData, TourChapter } from "@/types/portfolio";
import { WhatsAppLogo } from "./BrandIcons";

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
  const [rainfallMm, setRainfallMm] = useState(65);
  const [gateAutomation, setGateAutomation] = useState(75);

  const filtered =
    activeCategory === "All"
      ? capabilities
      : capabilities.filter((c) => c.category === activeCategory);

  // Interactive flood-gate simulation metrics
  const waterloggingCm = Math.max(
    2,
    Math.round((rainfallMm * 0.48) * (1 - gateAutomation * 0.0072))
  );
  const clearanceMinutes = Math.max(
    18,
    Math.round(rainfallMm * 1.9 - gateAutomation * 0.95)
  );
  const leadWindowMin = Math.round(35 + gateAutomation * 0.6);

  const buildWhatsAppLink = (prefill: string) =>
    `${hero.whatsappUrl}?text=${encodeURIComponent(prefill)}`;

  return (
    <section
      id="projects"
      className="relative bg-telemetry-obsidian text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      {/* Topographic Flow Lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-[380px] w-[580px] text-[#EDE8DF]/[0.06]"
        viewBox="0 0 580 380"
        fill="none"
      >
        <motion.path
          d="M0 90 C 120 40, 220 140, 340 80 C 430 35, 510 95, 580 70"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />
        <motion.path
          d="M0 170 C 140 120, 240 220, 360 155 C 450 110, 520 175, 580 150"
          stroke="#D48C3B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.7, delay: 0.2 }}
        />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D48C3B]">
              <Activity className="w-4 h-4" />
              <span>03 · Projects, AI/ML & Frontier R&D</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-sm text-[#7BC49A]">
              {chapter.subtitle}
            </p>
            <p className="mt-4 text-base text-[#EDE8DF]/75 leading-relaxed max-w-xl">
              {chapter.summary}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#EDE8DF]/55">
              <Info className="w-3.5 h-3.5 text-[#D48C3B]" />
              <span>
                Drag the simulation sliders to test drainage outcomes, or filter
                capabilities below
              </span>
            </p>
          </div>

          {/* Interactive Urban Flood-Gate & Weather ML Simulator */}
          <div className="lg:col-span-6 rounded-3xl border border-[#EDE8DF]/15 bg-[#151715] p-6 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-[#EDE8DF]/10 pb-3.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D48C3B]">
                <Sliders className="w-4 h-4" />
                <span>Interactive R&D · Flood-Gate Telemetry</span>
              </span>
              <CloudRain className="w-4 h-4 text-[#7BC49A]" />
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between font-mono text-xs mb-1.5">
                  <span className="text-[#EDE8DF]/75">Monsoon Rainfall Intensity</span>
                  <span className="text-[#D48C3B] font-semibold">{rainfallMm} mm/hr</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={120}
                  value={rainfallMm}
                  onChange={(e) => setRainfallMm(Number(e.target.value))}
                  aria-label="Monsoon rainfall intensity"
                  className="w-full accent-[#D48C3B] cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono text-xs mb-1.5">
                  <span className="text-[#EDE8DF]/75">ML Sluice-Gate Automation</span>
                  <span className="text-[#7BC49A] font-semibold">{gateAutomation}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={gateAutomation}
                  onChange={(e) => setGateAutomation(Number(e.target.value))}
                  aria-label="ML sluice-gate automation"
                  className="w-full accent-[#7BC49A] cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#EDE8DF]/10 bg-[#0D0E0D] p-3.5">
                <p className="font-mono text-[11px] text-[#EDE8DF]/55">Peak Depth</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#D48C3B]">
                  {waterloggingCm} cm
                </p>
              </div>
              <div className="rounded-2xl border border-[#EDE8DF]/10 bg-[#0D0E0D] p-3.5">
                <p className="font-mono text-[11px] text-[#EDE8DF]/55">Drain Time</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#7BC49A]">
                  {clearanceMinutes}m
                </p>
              </div>
              <div className="rounded-2xl border border-[#EDE8DF]/10 bg-[#0D0E0D] p-3.5">
                <p className="font-mono text-[11px] text-[#EDE8DF]/55">ML Lead</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#EDE8DF]">
                  +{leadWindowMin}m
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Capability Filter Matrix */}
        <div className="mt-14">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-mono transition-colors ${
                    active
                      ? "text-[#111211] font-semibold"
                      : "border border-[#EDE8DF]/18 text-[#EDE8DF]/75 hover:border-[#D48C3B]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="frontier-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#EDE8DF]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-[#EDE8DF]/14 bg-[#151715] p-6 flex flex-col justify-between hover:border-[#D48C3B]/60 transition-colors will-change-transform"
                >
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#D48C3B]">
                      {cap.category}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#EDE8DF]">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#EDE8DF]/75 leading-relaxed">
                      {cap.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {cap.deliverables.map((d, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#EDE8DF]/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#7BC49A] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EDE8DF]/10">
                    <a
                      href={buildWhatsAppLink(cap.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4D7C62] px-5 py-3 text-xs font-mono font-semibold text-[#111211] hover:bg-[#629B7B] transition-colors"
                    >
                      <WhatsAppLogo className="w-4 h-4" />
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
