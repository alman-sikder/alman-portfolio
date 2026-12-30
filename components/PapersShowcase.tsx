"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScrollText,
  FileText,
  ExternalLink,
  X,
  Droplets,
  Atom,
  Sprout,
} from "lucide-react";
import type { Publication } from "@/types/portfolio";
import { SnowfallOverlay } from "./SnowfallOverlay";

interface PapersShowcaseProps {
  publications: Publication[];
}

export function PapersShowcase({ publications }: PapersShowcaseProps) {
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);

  const getPaperIcon = (id: string) => {
    if (id.includes("cambridge")) return <Droplets className="w-5 h-5 text-[#7BC49A]" />;
    if (id.includes("cern")) return <Atom className="w-5 h-5 text-[#D48C3B]" />;
    return <Sprout className="w-5 h-5 text-[#7BC49A]" />;
  };

  return (
    <section
      id="papers"
      className="relative bg-blueprint-deep text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      {/* Interactive Dark-Region Snowfall */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-0 opacity-70">
        <SnowfallOverlay height={135} density={34} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#EDE8DF]/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7BC49A]">
              <ScrollText className="w-4 h-4 text-[#D48C3B]" />
              <span>01 · Research & Publications</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
              Published Papers
            </h2>
          </div>
          <p className="font-mono text-xs text-[#EDE8DF]/65">
            Click &ldquo;Read Paper&rdquo; for the live DOI / ResearchGate link
          </p>
        </div>

        {/* Open Editorial Rows instead of cramped boxes */}
        <div className="mt-8 divide-y divide-[#EDE8DF]/12">
          {publications.map((pub, idx) => (
            <motion.article
              key={pub.id}
              whileHover={{ x: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center will-change-transform"
            >
              <div className="lg:col-span-2 flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl border border-[#EDE8DF]/15 bg-[#18252E] flex items-center justify-center shrink-0">
                  {getPaperIcon(pub.id)}
                </div>
                <div>
                  <span className="font-mono text-xs text-[#EDE8DF]/45 block">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase text-[#D48C3B]">
                    {pub.venue}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#EDE8DF] leading-snug flex items-start gap-2.5">
                  <span>{pub.title}</span>
                </h3>
                <p className="mt-2 font-mono text-xs text-[#7BC49A]">
                  {pub.contributions}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2.5">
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
