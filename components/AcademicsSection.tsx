"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, Users, Mail, Info } from "lucide-react";
import type {
  EducationItem,
  HonorItem,
  ClubItem,
  ReferenceItem,
} from "@/types/portfolio";

interface AcademicsSectionProps {
  education: EducationItem[];
  honors: HonorItem[];
  clubs: ClubItem[];
  references: ReferenceItem[];
}

type AcadTab = "education" | "honors" | "clubs" | "references";

export function AcademicsSection({
  education,
  honors,
  clubs,
  references,
}: AcademicsSectionProps) {
  const [tab, setTab] = useState<AcadTab>("education");

  return (
    <section
      id="academics"
      className="relative bg-blueprint-deep text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#EDE8DF]/15">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7BC49A]">
              <GraduationCap className="w-4 h-4 text-[#D48C3B]" />
              <span>04 · Academics, Honors & Credentials</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
              Academic Foundation
            </h2>
          </div>

          <p className="inline-flex items-center gap-2 font-mono text-xs text-[#EDE8DF]/65">
            <Info className="w-3.5 h-3.5 text-[#D48C3B]" />
            <span>Select a tab to inspect degrees, honors, societies, or references</span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {(
            [
              { id: "education", label: `Education (${education.length})`, Icon: GraduationCap },
              { id: "honors", label: `Honors (${honors.length})`, Icon: Award },
              { id: "clubs", label: `Societies (${clubs.length})`, Icon: Users },
              { id: "references", label: `References (${references.length})`, Icon: Mail },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-mono transition-colors ${
                  active
                    ? "text-[#121D24] font-semibold"
                    : "border border-[#EDE8DF]/18 text-[#EDE8DF]/75 hover:border-[#D48C3B]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="academics-tab-pill"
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

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {tab === "education" ? (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-3xl border border-[#EDE8DF]/15 bg-[#18252E]/90 p-6 space-y-2"
                  >
                    <span className="font-mono text-xs text-[#D48C3B]">
                      {edu.period}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#EDE8DF]">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-[#EDE8DF]/80">{edu.degree}</p>
                    <p className="pt-2 font-mono text-xs text-[#7BC49A]">
                      {edu.result}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {tab === "honors" ? (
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

            {tab === "clubs" ? (
              <motion.div
                key="clubs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {clubs.map((club) => (
                  <div
                    key={club.id}
                    className="rounded-2xl border border-[#EDE8DF]/14 bg-[#18252E]/90 p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-serif text-lg text-[#EDE8DF]">
                        {club.organization}
                      </p>
                      <p className="mt-1 font-mono text-xs text-[#D48C3B]">
                        {club.position}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#EDE8DF]/60 shrink-0">
                      {club.period}
                    </span>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {tab === "references" ? (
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
    </section>
  );
}
