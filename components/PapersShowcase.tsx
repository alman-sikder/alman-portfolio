"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, FileText, ExternalLink, X, Info } from "lucide-react";
import type { Publication } from "@/types/portfolio";
import { CursorRepelHighlight } from "./CursorRepelHighlight";
import { SnowfallOverlay } from "./SnowfallOverlay";

interface PapersShowcaseProps {
  publications: Publication[];
}

export function PapersShowcase({ publications }: PapersShowcaseProps) {
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);

  return (
    <section
      id="papers"
      className="relative bg-blueprint-deep text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      {/* Subtle Snowfall piling on top edge */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-0 opacity-65">
        <SnowfallOverlay height={110} density={28} />
      </div>

      {/* Blueprint Schematic SVG */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[380px] w-[420px] text-[#D48C3B]/[0.12]"
        viewBox="0 0 420 380"
        fill="none"
      >
        <circle
          cx="260"
          cy="180"
          r="130"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="260" cy="180" r="80" stroke="currentColor" strokeWidth="1" />
        <line
          x1="100"
          y1="180"
          x2="400"
          y2="180"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <line
          x1="260"
          y1="20"
          x2="260"
          y2="340"
          stroke="currentColor"
          strokeWidth="0.9"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#EDE8DF]/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7BC49A]">
              <BookOpen className="w-4 h-4 text-[#D48C3B]" />
              <span>01 · Published Research & Papers</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
              Research & Publications
            </h2>
          </div>

          <p className="inline-flex items-center gap-2 font-mono text-xs text-[#EDE8DF]/65">
            <Info className="w-3.5 h-3.5 text-[#D48C3B]" />
            <span>
              Click &ldquo;Read Paper&rdquo; to open the published manuscript or
              inspect the abstract
            </span>
          </p>
        </div>

        <CursorRepelHighlight
          className="mt-10 rounded-3xl p-2"
          accentColor="rgba(123, 196, 154, 0.85)"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publications.map((pub, idx) => (
              <motion.article
                key={pub.id}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="flex flex-col justify-between rounded-3xl border border-[#EDE8DF]/18 bg-[#18252E]/92 backdrop-blur-md p-6 sm:p-7 shadow-xl hover:border-[#D48C3B]/70 transition-colors will-change-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-lg bg-[#D48C3B] px-3 py-1 font-mono text-xs font-semibold uppercase text-[#121D24]">
                      {pub.venue}
                    </span>
                    <span className="font-mono text-xs text-[#EDE8DF]/45">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl sm:text-2xl font-medium text-[#EDE8DF] leading-snug">
                    {pub.title}
                  </h3>

                  <p className="mt-3 font-mono text-xs text-[#7BC49A]">
                    {pub.contributions}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#EDE8DF]/12 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPub(pub)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE8DF]/20 px-4 py-2 text-xs font-mono font-medium text-[#EDE8DF] hover:border-[#D48C3B] hover:text-[#D48C3B] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Abstract</span>
                  </button>

                  {pub.paperUrl ? (
                    <a
                      href={pub.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#7BC49A] px-4 py-2 text-xs font-mono font-semibold text-[#121D24] hover:bg-[#93D6AF] transition-colors"
                    >
                      <span>Read Paper</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </div>
        </CursorRepelHighlight>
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
              {selectedPub.paperUrl ? (
                <div className="mt-6 flex justify-end">
                  <a
                    href={selectedPub.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#7BC49A] px-5 py-2.5 text-xs font-mono font-semibold text-[#121D24] hover:bg-[#93D6AF]"
                  >
                    <span>Open Full Paper</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
