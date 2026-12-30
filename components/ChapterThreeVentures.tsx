"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  TrendingUp,
  GraduationCap,
  ArrowRight,
  Radio,
  Info,
} from "lucide-react";
import type { TourChapter, Venture } from "@/types/portfolio";
import { YouTubeLogo, FacebookLogo, VercelLogo } from "./BrandIcons";

interface ChapterThreeProps {
  chapter: TourChapter;
  ventures: Venture[];
}

export function ChapterThreeVentures({ chapter, ventures }: ChapterThreeProps) {
  const [viewMode, setViewMode] = useState<"investor" | "student">("investor");

  const renderPlatformIcon = (url: string) => {
    if (url.includes("youtube.com")) return <YouTubeLogo className="w-4 h-4" />;
    if (url.includes("facebook.com")) return <FacebookLogo className="w-4 h-4" />;
    return <VercelLogo className="w-3.5 h-3.5" />;
  };

  return (
    <section
      id="ventures"
      className="relative bg-atelier-stone text-[#181512] py-20 sm:py-28 border-b border-[#181512]/15 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header + View Lens Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9E5B1B]">
              <Layers className="w-4 h-4" />
              <span>02 · Venture Ecosystem</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#181512]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-sm text-[#2D4739]">
              {chapter.subtitle}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#181512]/65">
              <Info className="w-3.5 h-3.5 text-[#9E5B1B]" />
              <span>
                Switch between Investor View and Student View to inspect each
                venture
              </span>
            </p>
          </div>

          <div
            role="group"
            aria-label="Venture perspective toggle"
            className="inline-flex items-center gap-1 rounded-full bg-[#CFC5B3] p-1.5 border border-[#181512]/15 self-start lg:self-auto"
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
                  className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-mono transition-colors ${
                    active
                      ? "text-[#EDE8DF] font-semibold"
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
                      className="absolute inset-0 rounded-full bg-[#181512] shadow-md"
                    />
                  ) : null}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Multi-Engine Funnel Schematic */}
        <div className="mt-10 rounded-3xl border border-[#181512]/15 bg-[#181512] text-[#EDE8DF] p-6 sm:p-7 shadow-xl">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D48C3B] mb-4">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Live Distribution Architecture</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-3 text-center">
            <div className="rounded-2xl border border-[#EDE8DF]/15 bg-[#24211D] p-4">
              <p className="font-mono text-[11px] text-[#D48C3B]">TOP OF FUNNEL</p>
              <p className="mt-1 font-serif text-xl inline-flex items-center gap-2 justify-center">
                <YouTubeLogo className="w-5 h-5" />
                <span>Almanacy</span>
              </p>
              <p className="text-xs text-[#EDE8DF]/60">Zero-CAC Media</p>
            </div>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-[#D48C3B] rotate-90 md:rotate-0" />
            </div>
            <div className="rounded-2xl border border-[#4D7C62]/40 bg-[#2D4739]/30 p-4">
              <p className="font-mono text-[11px] text-[#7BC49A]">CORE ENGINES</p>
              <p className="mt-1 font-serif text-xl">DSAT · IELTS · ALMA</p>
              <p className="text-xs text-[#EDE8DF]/65">EdTech & Advisory</p>
            </div>
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-[#D48C3B] rotate-90 md:rotate-0" />
            </div>
            <div className="rounded-2xl border border-[#D48C3B]/40 bg-[#D48C3B]/15 p-4">
              <p className="font-mono text-[11px] text-[#D48C3B]">D2C COMMERCE</p>
              <p className="mt-1 font-serif text-xl">Jersey Central</p>
              <p className="text-xs text-[#EDE8DF]/65">Batch Apparel</p>
            </div>
          </div>
        </div>

        {/* Venture Cards with Brand Logos */}
        <div
          id="venture-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {ventures.map((v) => (
            <motion.article
              key={v.id}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="clay-surface rounded-3xl border border-[#181512]/15 p-7 flex flex-col justify-between will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#181512] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#EDE8DF]">
                    {v.roleTag}
                  </span>
                  <span className="font-mono text-xs font-medium text-[#9E5B1B] uppercase">
                    {v.funnelStage}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-medium text-[#181512] flex items-center gap-2.5">
                  {v.communityUrl?.includes("youtube.com") ? (
                    <YouTubeLogo className="w-6 h-6 shrink-0" />
                  ) : null}
                  <span>{v.name}</span>
                </h3>

                <AnimatePresence mode="wait">
                  {viewMode === "investor" ? (
                    <motion.div
                      key="investor"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="mt-4 space-y-3 text-sm text-[#181512]/85"
                    >
                      <p>
                        <strong className="font-mono text-xs uppercase text-[#181512]">
                          Thesis:{" "}
                        </strong>
                        {v.investorCopy.thesis}
                      </p>
                      <p>
                        <strong className="font-mono text-xs uppercase text-[#2D4739]">
                          Mechanics:{" "}
                        </strong>
                        {v.investorCopy.mechanics}
                      </p>
                      <p>
                        <strong className="font-mono text-xs uppercase text-[#9E5B1B]">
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
                      className="mt-4 space-y-3 text-sm text-[#181512]/85"
                    >
                      <p>
                        <strong className="font-mono text-xs uppercase text-[#181512]">
                          Offer:{" "}
                        </strong>
                        {v.studentCopy.offer}
                      </p>
                      <p>
                        <strong className="font-mono text-xs uppercase text-[#2D4739]">
                          Outcome:{" "}
                        </strong>
                        {v.studentCopy.outcome}
                      </p>
                      <p>
                        <strong className="font-mono text-xs uppercase text-[#9E5B1B]">
                          Format:{" "}
                        </strong>
                        {v.studentCopy.format}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-7 pt-4 border-t border-[#181512]/12 flex flex-wrap gap-2.5">
                {v.platformUrl ? (
                  <a
                    href={v.platformUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-mono font-semibold text-[#181512] hover:bg-[#181512] hover:text-[#EDE8DF] transition-colors"
                  >
                    {renderPlatformIcon(v.platformUrl)}
                    <span>{v.platformLabel || "Open Platform"}</span>
                  </a>
                ) : null}

                {v.communityUrl ? (
                  <a
                    href={v.communityUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-mono font-semibold text-[#181512] hover:bg-[#181512] hover:text-[#EDE8DF] transition-colors"
                  >
                    {renderPlatformIcon(v.communityUrl)}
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
