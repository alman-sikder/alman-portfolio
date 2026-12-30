"use client";

import { GraduationCap, Award, Users, Mail, CheckCircle2 } from "lucide-react";
import type {
  EducationItem,
  HonorItem,
  ClubItem,
  ReferenceItem,
} from "@/types/portfolio";
import { SnowfallOverlay } from "./SnowfallOverlay";

interface AcademicsSectionProps {
  education: EducationItem[];
  honors: HonorItem[];
  clubs: ClubItem[];
  references: ReferenceItem[];
}

export function AcademicsSection({
  education,
  honors,
  clubs,
  references,
}: AcademicsSectionProps) {
  // Highlight University of Dhaka, SAT 1530 / IELTS 7.0, and HSC (not SSC)
  const du = education.find((e) => e.id === "edu-du");
  const hsc = education.find((e) => e.id === "edu-hsc");

  return (
    <section
      id="academics"
      className="relative bg-blueprint-deep text-[#EDE8DF] py-20 sm:py-28 border-b border-[#EDE8DF]/12 overflow-hidden"
    >
      {/* Interactive Dark-Region Snowfall */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-0 opacity-65">
        <SnowfallOverlay height={130} density={32} />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="pb-8 border-b border-[#EDE8DF]/15">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7BC49A]">
            <GraduationCap className="w-4 h-4 text-[#D48C3B]" />
            <span>03 · Academics, Honors & Credentials</span>
          </div>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#EDE8DF]">
            Academic Foundation
          </h2>
        </div>

        {/* 1. Primary Education & SAT 1530 Highlight Row (Always Visible) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#EDE8DF]/12">
          {du ? (
            <div className="border-l-2 border-[#7BC49A] pl-5">
              <span className="font-mono text-xs text-[#D48C3B]">
                {du.period}
              </span>
              <h3 className="mt-1 font-serif text-2xl text-[#EDE8DF]">
                {du.institution}
              </h3>
              <p className="mt-1 text-sm text-[#EDE8DF]/80">{du.degree}</p>
              <p className="mt-2 font-mono text-xs text-[#7BC49A]">
                {du.result}
              </p>
            </div>
          ) : null}

          {/* SAT 1530 & IELTS 7.0 Highlight (Replacing SSC) */}
          <div className="border-l-2 border-[#D48C3B] pl-5">
            <span className="font-mono text-xs text-[#7BC49A]">
              STANDARDIZED BENCHMARKS
            </span>
            <h3 className="mt-1 font-serif text-2xl text-[#EDE8DF]">
              SAT 1530 · IELTS 7.0
            </h3>
            <p className="mt-1 text-sm text-[#EDE8DF]/80">
              Quantitative & Analytical Reasoning · Academic English
            </p>
            <p className="mt-2 font-mono text-xs text-[#D48C3B]">
              99th Percentile · 5 Languages
            </p>
          </div>

          {hsc ? (
            <div className="border-l-2 border-[#7BC49A] pl-5">
              <span className="font-mono text-xs text-[#D48C3B]">
                HSC · {hsc.period}
              </span>
              <h3 className="mt-1 font-serif text-2xl text-[#EDE8DF]">
                {hsc.institution}
              </h3>
              <p className="mt-1 text-sm text-[#EDE8DF]/80">{hsc.degree}</p>
              <p className="mt-2 font-mono text-xs text-[#7BC49A]">
                {hsc.result}
              </p>
            </div>
          ) : null}
        </div>

        {/* 2. Honors & Competitions (Always Visible — No Hidden Tabs) */}
        <div className="mt-12 pb-12 border-b border-[#EDE8DF]/12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D48C3B] mb-6">
            <Award className="w-4 h-4" />
            <span>Competitions & Honors ({honors.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5">
            {honors.map((h) => (
              <div
                key={h.id}
                className="border-b border-[#EDE8DF]/10 pb-3.5 flex flex-col justify-between"
              >
                <div>
                  <p className="font-serif text-lg text-[#EDE8DF] leading-snug">
                    {h.title}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#7BC49A]">
                    {h.award}
                  </p>
                </div>
                <p className="mt-2 font-mono text-[11px] text-[#EDE8DF]/55">
                  {h.scope} · {h.year}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Societies & Academic References (Always Visible Side-by-Side) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#7BC49A] mb-5">
              <Users className="w-4 h-4" />
              <span>Societies & Leadership</span>
            </div>
            <div className="space-y-3.5">
              {clubs.map((club) => (
                <div
                  key={club.id}
                  className="flex items-start justify-between gap-4 border-b border-[#EDE8DF]/10 pb-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D48C3B] shrink-0 mt-1" />
                    <div>
                      <p className="text-base font-medium text-[#EDE8DF]">
                        {club.organization}
                      </p>
                      <p className="text-xs font-mono text-[#7BC49A]">
                        {club.position}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[#EDE8DF]/55 shrink-0">
                    {club.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D48C3B] mb-5">
              <Mail className="w-4 h-4" />
              <span>Academic References</span>
            </div>
            <div className="space-y-5">
              {references.map((ref) => (
                <div
                  key={ref.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#EDE8DF]/10 pb-4"
                >
                  <div>
                    <p className="font-serif text-xl text-[#EDE8DF]">
                      {ref.name}
                    </p>
                    <p className="text-sm text-[#EDE8DF]/80">{ref.title}</p>
                    <p className="text-xs text-[#EDE8DF]/55 mt-0.5">
                      {ref.affiliation}
                    </p>
                  </div>
                  <a
                    href={`mailto:${ref.email}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D48C3B]/45 px-4 py-2 text-xs font-mono font-semibold text-[#D48C3B] hover:bg-[#D48C3B] hover:text-[#121D24] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
