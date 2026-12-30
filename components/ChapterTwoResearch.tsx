"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Award,
  BookOpen,
  GraduationCap,
  Users,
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

export function ChapterTwoResearch({
  chapter,
  publications,
  honors,
  education,
  clubs,
  references,
}: ChapterTwoProps) {
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);

  return (
    <section
      id="chapter-02"
      className="relative bg-[#EFECE6] bg-swiss-grid text-[#1D2A33] py-20 sm:py-28 border-b border-[#1D2A33]/12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Swiss Technical Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#1D2A33]/15"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#2D4739]">
              <Compass className="w-3.5 h-3.5 text-[#C47D2B]" />
              <span>{chapter.eyebrow}</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#1D2A33]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-xs text-[#1D2A33]/70">
              {chapter.subtitle}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#1D2A33]/85 leading-relaxed max-w-2xl">
              {chapter.summary}
            </p>
          </div>

          {/* Standardized Benchmarks Readout */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#1D2A33]/15 bg-[#F7F3EB]/85 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#1D2A33]/60">
                Digital SAT
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#1D2A33]">
                1530
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#2D4739]">
                99th Percentile Logic
              </p>
            </div>
            <div className="rounded-xl border border-[#1D2A33]/15 bg-[#F7F3EB]/85 p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#1D2A33]/60">
                IELTS Academic
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-[#1D2A33]">
                7.0
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[#C47D2B]">
                5 Languages Spoken
              </p>
            </div>
          </div>
        </motion.div>

        {/* Marginalia strip */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapter.marginalia.map((note, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#1D2A33]/12 bg-[#F7F3EB]/70 px-4 py-3 font-mono text-xs text-[#1D2A33]/80"
            >
              {note}
            </div>
          ))}
        </div>

        {/* Publications Grid */}
        <div className="mt-14">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#1D2A33]/70 mb-5">
            <BookOpen className="w-4 h-4 text-[#2D4739]" />
            <span>Publications & Technical Papers</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1D2A33]/15 bg-[#F7F3EB]/90 p-5 shadow-sm hover:border-[#2D4739]/50 transition-colors"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#1D2A33] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F7F3EB]">
                    {pub.venue}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-medium text-[#1D2A33] leading-snug">
                    {pub.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-[#2D4739]">
                    {pub.contributions}
                  </p>
                  <p className="mt-2 text-xs text-[#1D2A33]/75 leading-relaxed">
                    {pub.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1D2A33]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPub(pub)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#1D2A33] hover:text-[#C47D2B] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Inspect Abstract</span>
                  </button>

                  {pub.paperUrl ? (
                    <a
                      href={pub.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#2D4739] hover:underline"
                    >
                      <span>Paper</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Honors & Education + Clubs */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Honors Table */}
          <div className="lg:col-span-7 rounded-2xl border border-[#1D2A33]/15 bg-[#F7F3EB]/90 p-5 sm:p-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#1D2A33]/75 mb-4">
              <Award className="w-4 h-4 text-[#C47D2B]" />
              <span>Competitions & Honors</span>
            </div>
            <div className="divide-y divide-[#1D2A33]/10">
              {honors.map((h) => (
                <div
                  key={h.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[#1D2A33]">
                      {h.title}
                    </p>
                    <p className="text-xs font-mono text-[#2D4739]">
                      {h.award}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#1D2A33]/65">
                    <span className="rounded bg-[#1D2A33]/[0.06] px-2 py-0.5">
                      {h.scope}
                    </span>
                    <span>{h.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Societies */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#1D2A33]/15 bg-[#F7F3EB]/90 p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#1D2A33]/75 mb-4">
                <GraduationCap className="w-4 h-4 text-[#2D4739]" />
                <span>Education</span>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="border-l-2 border-[#2D4739] pl-3.5"
                  >
                    <p className="text-sm font-semibold text-[#1D2A33]">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-[#1D2A33]/80">{edu.degree}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#C47D2B]">
                      {edu.period} · {edu.result}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#1D2A33]/15 bg-[#F7F3EB]/90 p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#1D2A33]/75 mb-4">
                <Users className="w-4 h-4 text-[#C47D2B]" />
                <span>Societies & Leadership</span>
              </div>
              <div className="space-y-2.5">
                {clubs.map((club) => (
                  <div
                    key={club.id}
                    className="flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-[#1D2A33]">
                        {club.organization}
                      </p>
                      <p className="text-[#1D2A33]/65">{club.position}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-[#1D2A33]/55">
                      {club.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Academic References */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {references.map((ref) => (
            <div
              key={ref.id}
              className="rounded-2xl border border-[#1D2A33]/15 bg-[#F7F3EB]/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#2D4739]">
                  Academic Reference
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-[#1D2A33]">
                  {ref.name}
                </p>
                <p className="text-xs text-[#1D2A33]/75">{ref.title}</p>
                <p className="text-[11px] text-[#1D2A33]/60">
                  {ref.affiliation}
                </p>
              </div>
              <a
                href={`mailto:${ref.email}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1D2A33]/20 bg-white/70 px-3.5 py-2 text-xs font-mono text-[#1D2A33] hover:border-[#C47D2B] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#C47D2B]" />
                <span>Contact</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Publication Detail Modal */}
      <AnimatePresence>
        {selectedPub ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181512]/55 backdrop-blur-sm p-4"
            onClick={() => setSelectedPub(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#1D2A33]/20 bg-[#F7F3EB] p-6 shadow-2xl text-[#1D2A33]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded bg-[#1D2A33] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F7F3EB]">
                  {selectedPub.venue}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPub(null)}
                  className="rounded-full p-1 hover:bg-[#1D2A33]/10"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium leading-snug">
                {selectedPub.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-[#2D4739]">
                Roles: {selectedPub.contributions}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#1D2A33]/85">
                {selectedPub.summary}
              </p>
              <div className="mt-6 flex justify-end gap-2">
                {selectedPub.paperUrl ? (
                  <a
                    href={selectedPub.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2D4739] px-4 py-2 text-xs font-mono text-[#F7F3EB]"
                  >
                    <span>Open Paper</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setSelectedPub(null)}
                  className="rounded-full border border-[#1D2A33]/20 px-4 py-2 text-xs font-mono"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
