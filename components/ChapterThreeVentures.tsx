"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  TrendingUp,
  GraduationCap,
  ArrowRight,
  Radio,
  FlaskConical,
  BookOpenCheck,
  Shirt,
  Target,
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

  const getBusinessIcon = (v: Venture) => {
    if (v.communityUrl?.includes("youtube.com"))
      return <YouTubeLogo className="w-6 h-6 shrink-0" />;
    if (v.id.includes("research"))
      return <FlaskConical className="w-5 h-5 text-[#2D4739] shrink-0" />;
    if (v.id.includes("dsat"))
      return <Target className="w-5 h-5 text-[#9E5B1B] shrink-0" />;
    if (v.id.includes("ielts"))
      return <BookOpenCheck className="w-5 h-5 text-[#2D4739] shrink-0" />;
    if (v.id.includes("jersey"))
      return <Shirt className="w-5 h-5 text-[#9E5B1B] shrink-0" />;
    return <Briefcase className="w-5 h-5 text-[#181512] shrink-0" />;
  };

  return (
    <section
      id="ventures"
      className="relative bg-atelier-stone text-[#181512] py-20 sm:py-28 border-b border-[#181512]/15 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header + View Lens Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#181512]/12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#9E5B1B]">
              <Briefcase className="w-4 h-4" />
              <span>02 · Businesses & Ventures</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#181512]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-sm text-[#2D4739]">
              {chapter.subtitle}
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

        {/* Open Funnel Flow Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-[#181512]/80">
          <span className="inline-flex items-center gap-1.5 text-[#9E5B1B] font-semibold">
            <Radio className="w-4 h-4 animate-pulse" />
            Funnel:
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#181512] text-[#EDE8DF] px-3.5 py-1.5">
            <YouTubeLogo className="w-4 h-4" />
            Almanacy (Media)
          </span>
          <ArrowRight className="w-4 h-4 text-[#9E5B1B]" />
          <span className="rounded-full bg-[#2D4739] text-[#EDE8DF] px-3.5 py-1.5">
            DSAT · IELTS · ALMA Research
          </span>
          <ArrowRight className="w-4 h-4 text-[#9E5B1B]" />
          <span className="rounded-full bg-[#9E5B1B] text-[#EDE8DF] px-3.5 py-1.5">
            Jersey Central (D2C)
          </span>
        </div>

        {/* Sorted, Open Editorial Venture Grid */}
        <div
          id="venture-grid"
          className="mt-8 divide-y divide-[#181512]/12 border-t border-[#181512]/12"
        >
          {ventures.map((v) => (
            <motion.article
              key={v.id}
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start will-change-transform"
            >
              {/* Left: Business Identity + Icon */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2.5">
                  {getBusinessIcon(v)}
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#181512]">
                    {v.name}
                  </h3>
                </div>
                <div className="mt-2 flex items-center gap-2 font-mono text-xs">
                  <span className="rounded-full bg-[#181512] px-3 py-0.5 text-[#EDE8DF]">
                    {v.roleTag}
                  </span>
                  <span className="text-[#9E5B1B] font-semibold">
                    {v.funnelStage}
                  </span>
                </div>
              </div>

              {/* Middle: Lens Copy */}
              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  {viewMode === "investor" ? (
                    <motion.div
                      key="investor"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2 text-sm text-[#181512]/85"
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
                    </motion.div>
                  ) : (
                    <motion.div
                      key="student"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2 text-sm text-[#181512]/85"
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Clean Brand Icon Links */}
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2.5">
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
