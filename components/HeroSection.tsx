"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, Info } from "lucide-react";
import type { HeroData } from "@/types/portfolio";
import { PhysicsCollarCard } from "./PhysicsCollarCard";
import { SnowfallOverlay } from "./SnowfallOverlay";
import { CursorRepelHighlight } from "./CursorRepelHighlight";
import { WhatsAppLogo } from "./BrandIcons";

interface HeroSectionProps {
  hero: HeroData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const STAT_TILES = [
  { value: "1530", label: "Digital SAT" },
  { value: "7.0", label: "IELTS Band" },
  { value: "5", label: "Active Ventures" },
  { value: "3", label: "Published Papers" },
];

export function HeroSection({ hero }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-isobar-dark text-[#EDE8DF] pt-24 pb-16 sm:pt-28 sm:pb-24 border-b border-[#EDE8DF]/10"
    >
      {/* Top Snowfall & Pile-Up Overlay */}
      <div className="pointer-events-none absolute top-0 inset-x-0 z-10">
        <SnowfallOverlay height={150} density={44} />
      </div>

      {/* Animated Atmospheric Isobar Contours */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#EDE8DF]/[0.055]"
        viewBox="0 0 1200 700"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M-50 560 C 200 440, 420 620, 680 420 C 900 250, 1080 340, 1260 180"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
        />
        <motion.path
          d="M-50 470 C 230 350, 450 520, 720 330 C 940 175, 1100 250, 1260 100"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.1, delay: 0.2, ease: EASE }}
        />
        <motion.path
          d="M-50 640 C 220 530, 460 690, 730 500 C 940 350, 1110 420, 1260 280"
          stroke="#D48C3B"
          strokeOpacity="0.25"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, delay: 0.35, ease: EASE }}
        />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left: Bold Editorial Identity + Cursor-Repel Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7 pt-2 sm:pt-6"
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#7BC49A]">
              {hero.roleLine}
            </p>

            <h1 className="mt-3 font-serif text-4xl sm:text-6xl lg:text-[4rem] font-medium tracking-tight text-[#EDE8DF] leading-[1.06]">
              {hero.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#EDE8DF]/75 leading-relaxed max-w-xl">
              {hero.subheadline}
            </p>

            {/* Cursor-Repel Interactive Stat Highlight Zone */}
            <CursorRepelHighlight className="mt-8 rounded-3xl border border-[#EDE8DF]/12 bg-[#161716]/85 p-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STAT_TILES.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.2 + idx * 0.06,
                      ease: EASE,
                    }}
                    className="rounded-2xl border border-[#EDE8DF]/12 bg-[#111211]/85 px-4 py-3.5 backdrop-blur-sm"
                  >
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-[#D48C3B]">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#EDE8DF]/70">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CursorRepelHighlight>

            {/* Clear Interactive Instructions */}
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-[#EDE8DF]/55">
              <Info className="w-3.5 h-3.5 text-[#D48C3B]" />
              <span>
                Move cursor over stats to repel particles · Pull or flip the ID
                card on the right
              </span>
            </p>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("papers")}
                className="inline-flex items-center gap-2 rounded-full bg-[#D48C3B] px-7 py-3.5 text-sm font-semibold text-[#111211] shadow-lg hover:bg-[#E09B4B] transition-colors"
              >
                <span>Explore Papers & Work</span>
                <ArrowDown className="w-4 h-4" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#EDE8DF]/20 bg-[#1A1B1A] px-6 py-3.5 text-sm font-medium text-[#EDE8DF] hover:border-[#25D366] transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
                <span>WhatsApp</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={`mailto:${hero.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#EDE8DF]/20 px-6 py-3.5 text-sm font-medium text-[#EDE8DF]/85 hover:border-[#D48C3B] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D48C3B]" />
                <span>Email</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right: Top-Right Interactive Physics Collar Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PhysicsCollarCard
              hero={hero}
              onJumpToVentures={() => scrollTo("ventures")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
