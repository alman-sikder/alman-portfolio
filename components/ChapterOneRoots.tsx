"use client";

import { motion } from "framer-motion";
import { Feather, Bookmark } from "lucide-react";
import type { TourChapter } from "@/types/portfolio";

interface ChapterOneProps {
  chapter: TourChapter;
}

export function ChapterOneRoots({ chapter }: ChapterOneProps) {
  return (
    <section
      id="chapter-01"
      className="relative bg-[#F4EFE6] text-[#2A241E] py-20 sm:py-28 border-b border-[#2A241E]/12 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative + Marginalia */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#C47D2B]">
              <Feather className="w-3.5 h-3.5" />
              <span>{chapter.eyebrow}</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#181512]">
              {chapter.title}
            </h2>
            <p className="mt-2 font-mono text-xs text-[#2A241E]/65">
              {chapter.subtitle}
            </p>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#2A241E]/85">
              {chapter.summary}
            </p>

            {/* INTJ Marginalia Notes */}
            <div className="mt-7 space-y-3">
              {chapter.marginalia.map((note, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border-l-2 border-[#C47D2B] bg-[#EFECE6]/75 px-4 py-3 text-xs sm:text-sm font-mono text-[#2A241E]/80 leading-relaxed"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#C47D2B] block mb-1">
                    <Bookmark className="w-3 h-3" />
                    INTJ Marginalia
                  </span>
                  {note}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Field-Notebook Milestones */}
          <div className="lg:col-span-7 relative">
            <div className="hidden sm:block absolute left-5 top-3 bottom-3 w-px bg-[#2A241E]/15" />
            <div className="space-y-5">
              {chapter.milestones.map((m, idx) => (
                <motion.article
                  key={m.id}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative sm:pl-14"
                >
                  <div className="hidden sm:flex absolute left-2.5 top-5 h-5 w-5 items-center justify-center rounded-full border border-[#2A241E]/30 bg-[#F4EFE6]">
                    <span className="h-2 w-2 rounded-full bg-[#2D4739]" />
                  </div>

                  <div className="rounded-2xl border border-[#2A241E]/12 bg-[#F7F3EB]/85 p-5 shadow-sm hover:border-[#C47D2B]/50 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#2D4739]">
                        {m.year}
                      </span>
                      <span className="rounded-full bg-[#2A241E]/[0.06] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#2A241E]/75">
                        {m.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg sm:text-xl font-medium text-[#181512]">
                      {m.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#2A241E]/75 leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
