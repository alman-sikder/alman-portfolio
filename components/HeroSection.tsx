"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin, MessageCircle, Mail, Sparkles } from "lucide-react";
import type { HeroData } from "@/types/portfolio";

interface HeroSectionProps {
  hero: HeroData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ hero }: HeroSectionProps) {
  const scrollToTour = () => {
    const el = document.getElementById("chapter-01");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#F4EFE6] text-[#2A241E] bg-notebook-grid pt-24 pb-20 sm:pt-32 sm:pb-28 border-b border-[#2A241E]/10"
    >
      {/* Animated botanical ink ornament */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-20 h-[420px] w-[420px] text-[#2A241E]/[0.075]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <motion.path
          d="M100 190 C100 130, 95 80, 115 20"
          stroke="currentColor"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <motion.path
          d="M102 140 C70 128, 52 108, 46 86 C68 92, 86 112, 102 140 Z"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        />
        <motion.path
          d="M103 105 C135 92, 154 70, 162 48 C138 54, 118 76, 103 105 Z"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
        />
        <motion.circle
          cx="115"
          cy="20"
          r="3"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.2 }}
        />
      </svg>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="max-w-3xl"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#2A241E]/15 bg-[#EFECE6]/90 px-3.5 py-1 text-xs font-mono text-[#2A241E]/80">
            <MapPin className="w-3.5 h-3.5 text-[#C47D2B]" />
            <span>{hero.location}</span>
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#2D4739]">
            {hero.roleLine}
          </p>

          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#181512] leading-[1.08]">
            {hero.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#2A241E]/80 leading-relaxed max-w-2xl">
            {hero.subheadline}
          </p>

          <p className="mt-4 text-sm sm:text-base text-[#2A241E]/75 leading-relaxed max-w-2xl">
            {hero.bio}
          </p>

          {/* Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            {hero.badges.map((badge, idx) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.05, ease: EASE }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2A241E]/12 bg-[#F7F3EB] px-3 py-1.5 text-xs font-mono text-[#2A241E]"
              >
                <Sparkles className="w-3 h-3 text-[#C47D2B]" />
                {badge}
              </motion.span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToTour}
              className="inline-flex items-center gap-2 rounded-full bg-[#181512] px-6 py-3 text-sm font-medium text-[#F7F3EB] shadow-md hover:bg-[#2D4739] transition-colors"
            >
              <span>Start Walking Tour</span>
              <ArrowDown className="w-4 h-4" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={hero.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2A241E]/20 bg-[#F7F3EB] px-5 py-3 text-sm font-medium text-[#2A241E] hover:border-[#2D4739] hover:text-[#2D4739] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#2D4739]" />
              <span>WhatsApp</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={`mailto:${hero.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#2A241E]/20 bg-transparent px-5 py-3 text-sm font-medium text-[#2A241E] hover:border-[#C47D2B] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C47D2B]" />
              <span>Email</span>
            </motion.a>
          </div>

          <p className="mt-8 font-serif italic text-sm text-[#2A241E]/65">
            Motto: “{hero.motto}”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
