"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, CheckCircle2 } from "lucide-react";
import type { CapabilityItem, HeroData, TourChapter } from "@/types/portfolio";
import { WhatsAppLogo } from "./BrandIcons";
import { SnowfallOverlay } from "./SnowfallOverlay";

interface ChapterFourProps {
  chapter: TourChapter;
  capabilities: CapabilityItem[];
  hero: HeroData;
}

const CATEGORIES = [
  "All",
  "AI / ML & Automation",
  "Weather & Drainage Systems",
  "Research & Mentorship",
  "DSAT / IELTS / Academic Tutoring",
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
      id="projects"
      className="relative bg-telemetry-obsidian text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      {/* Interactive Dark-Region Snowfall */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-0 opacity-65">
        <SnowfallOverlay height={135} density={34} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl pb-8 border-b border-[#EDE8DF]/12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D48C3B]">
            <Activity className="w-4 h-4" />
            <span>04 · Projects, AI/ML & Active Work</span>
          </div>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
            {chapter.title}
          </h2>
          <p className="mt-2 font-mono text-sm text-[#7BC49A]">
            {chapter.subtitle}
          </p>
          <p className="mt-4 text-base text-[#EDE8DF]/75 leading-relaxed">
            {chapter.summary}
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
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

        {/* Open Editorial Rows */}
        <div className="mt-8 divide-y divide-[#EDE8DF]/12 border-t border-[#EDE8DF]/12">
          <AnimatePresence mode="popLayout">
            {filtered.map((cap) => (
              <motion.div
                key={cap.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D48C3B]">
                    {cap.category}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#EDE8DF]">
                    {cap.title}
                  </h3>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm sm:text-base text-[#EDE8DF]/80 leading-relaxed">
                    {cap.description}
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                    {cap.deliverables.map((d, idx) => (
                      <li
                        key={idx}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7BC49A]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <a
                    href={buildWhatsAppLink(cap.whatsappPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4D7C62] px-5 py-2.5 text-xs font-mono font-semibold text-[#111211] hover:bg-[#629B7B] transition-colors"
                  >
                    <WhatsAppLogo className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
