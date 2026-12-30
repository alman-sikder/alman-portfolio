"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Award,
  BookOpen,
  GraduationCap,
  FileText,
  X,
  ExternalLink,
  Mail,
} from "lucide-react";
import type {
  TourChapter,
  Publication,
  HonorItem,
  EducationItem,
  ClubItem,
  ReferenceItem,
} from "@/types/portfolio";

interface ChapterTwoProps {
  chapter: TourChapter;
  publications: Publication[];
  honors: HonorItem[];
  education: EducationItem[];
  clubs: ClubItem[];
  references: ReferenceItem[];
}

type ResearchTab = "publications" | "honors" | "education" | "references";

export function ChapterTwoResearch({
  chapter,
  publications,
  honors,
  education,
  clubs,
  references,
}: ChapterTwoProps) {
  const [activeTab, setActiveTab] = useState<ResearchTab>("publications");
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);

  return (
    <section
      id="chapter-02"
      className="relative bg-blueprint-deep text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      {/* Swiss Technical Blueprint Schematic Background */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[380px] w-[420px] text-[#D48C3B]/[0.12]"
        viewBox="0 0 420 380"
        fill="none"
      >
        <circle cx="260" cy="180" r="130" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="260" cy="180" r="80" stroke="currentColor" strokeWidth="1" />
        <line x1="100" y1="180" x2="400" y2="180" stroke="currentColor" strokeWidth="0.9" />
        <line x1="260" y1="20" x2="260" y2="340" stroke="currentColor" strokeWidth="0.9" />
        <path d="M130 290 L260 180 L360 95" stroke="#7BC49A" strokeWidth="1.2" />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header + Key Benchmark Readouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#EDE8DF]/15">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7BC49A]">
              <Compass className="w-4 h-4 text-[#D48C3B]" />
              <span>{chapter.eyebrow}</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-sm text-[#EDE8DF]/70">
              {chapter.subtitle}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-[#EDE8DF]/15 bg-[#18252E] p-4">
              <p className="font-mono text-[11px] uppercase text-[#EDE8DF]/60">SAT</p>
              <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#D48C3B]">1530</p>
            </div>
            <div className="rounded-2xl border border-[#EDE8DF]/15 bg-[#18252E] p-4">
              <p className="font-mono text-[11px] uppercase text-[#EDE8DF]/60">IELTS</p>
              <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#7BC49A]">7.0</p>
            </div>
            <div className="rounded-2xl border border-[#EDE8DF]/15 bg-[#18252E] p-4">
              <p className="font-mono text-[11px] uppercase text-[#EDE8DF]/60">SJWP</p>
              <p className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#EDE8DF]">Finalist</p>
            </div>
          </div>
        </div>

        {/* Interactive Tab Switcher */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(
            [
              { id: "publications", label: `Publications (${publications.length})`, Icon: BookOpen },
              { id: "honors", label: `Honors (${honors.length})`, Icon: Award },
              { id: "education", label: "Education & Societies", Icon: GraduationCap },
              { id: "references", label: `References (${references.length})`, Icon: Mail },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-mono transition-colors ${
                  active
                    ? "text-[#121D24] font-semibold"
                    : "border border-[#EDE8DF]/18 text-[#EDE8DF]/75 hover:border-[#D48C3B]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="research-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#D48C3B]"
                  />
                ) : null}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {activeTab === "publications" ? (
              <motion.div
                key="publications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {publications.map((pub) => (
                  <div
                    key={pub.id}
                    className="flex flex-col justify-between rounded-3xl border border-[#EDE8DF]/15 bg-[#18252E]/90 p-6 hover:border-[#D48C3B]/60 transition-colors"
                  >
                    <div>
                      <span className="inline-block rounded-lg bg-[#D48C3B] px-3 py-1 font-mono text-xs font-semibold uppercase text-[#121D24]">
                        {pub.venue}
                      </span>
                      <h3 className="mt-4 font-serif text-xl font-medium text-[#EDE8DF] leading-snug">
                        {pub.title}
                      </h3>
                      <p className="mt-3 font-mono text-xs text-[#7BC49A]">
                        {pub.contributions}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#EDE8DF]/12 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedPub(pub)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-medium text-[#D48C3B] hover:underline"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Inspect Abstract</span>
                      </button>
                      {pub.paperUrl ? (
                        <a
                          href={pub.paperUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#7BC49A] hover:underline"
                        >
                          <span>Paper</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {activeTab === "honors" ? (
              <motion.div
                key="honors"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {honors.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-2xl border border-[#EDE8DF]/14 bg-[#18252E]/90 p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-serif text-lg font-medium text-[#EDE8DF]">
                        {h.title}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#7BC49A]">
                        {h.award}
                      </p>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <span className="block rounded bg-[#D48C3B]/20 text-[#D48C3B] px-2.5 py-1">
                        {h.scope}
                      </span>
                      <span className="mt-1 block text-[#EDE8DF]/60">
                        {h.year}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {activeTab === "education" ? (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                <div className="rounded-3xl border border-[#EDE8DF]/15 bg-[#18252E]/90 p-6 space-y-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#D48C3B]">
                    Academic Track
                  </p>
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="border-l-2 border-[#7BC49A] pl-4"
                    >
                      <p className="font-serif text-xl text-[#EDE8DF]">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-[#EDE8DF]/80">{edu.degree}</p>
                      <p className="mt-1 font-mono text-xs text-[#D48C3B]">
                        {edu.period} · {edu.result}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-3xl border border-[#EDE8DF]/15 bg-[#18252E]/90 p-6 space-y-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#7BC49A]">
                    Societies & Leadership
                  </p>
                  {clubs.map((club) => (
                    <div
                      key={club.id}
                      className="flex items-start justify-between gap-4 border-b border-[#EDE8DF]/10 pb-3 last:border-0"
                    >
                      <div>
                        <p className="text-base font-medium text-[#EDE8DF]">
                          {club.organization}
                        </p>
                        <p className="text-xs font-mono text-[#D48C3B]">
                          {club.position}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[#EDE8DF]/60 shrink-0">
                        {club.period}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : null}

            {activeTab === "references" ? (
              <motion.div
                key="references"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {references.map((ref) => (
                  <div
                    key={ref.id}
                    className="rounded-3xl border border-[#EDE8DF]/15 bg-[#18252E]/90 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#7BC49A]">
                        Academic Reference
                      </p>
                      <p className="mt-1 font-serif text-2xl text-[#EDE8DF]">
                        {ref.name}
                      </p>
                      <p className="text-sm text-[#EDE8DF]/80">{ref.title}</p>
                      <p className="text-xs text-[#EDE8DF]/55 mt-0.5">
                        {ref.affiliation}
                      </p>
                    </div>
                    <a
                      href={`mailto:${ref.email}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D48C3B] px-5 py-2.5 text-xs font-mono font-semibold text-[#121D24] hover:bg-[#E09B4B]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </a>
                  </div>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      {/* Abstract Modal */}
      <AnimatePresence>
        {selectedPub ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setSelectedPub(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-[#EDE8DF]/20 bg-[#18252E] p-7 shadow-2xl text-[#EDE8DF]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-lg bg-[#D48C3B] px-3 py-1 font-mono text-xs font-semibold uppercase text-[#121D24]">
                  {selectedPub.venue}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPub(null)}
                  className="rounded-full p-1.5 hover:bg-[#EDE8DF]/10"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium leading-snug">
                {selectedPub.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#7BC49A]">
                {selectedPub.contributions}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#EDE8DF]/85">
                {selectedPub.summary}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
