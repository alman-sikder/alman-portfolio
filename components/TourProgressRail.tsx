"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { Lock, Compass } from "lucide-react";

const STOPS = [
  { id: "hero", label: "Start", code: "00" },
  { id: "chapter-01", label: "Roots", code: "01" },
  { id: "chapter-02", label: "Research", code: "02" },
  { id: "chapter-03", label: "Ventures", code: "03" },
  { id: "chapter-04", label: "Frontier", code: "04" },
  { id: "field-ledger", label: "Ledger", code: "05" },
];

export function TourProgressRail() {
  const [activeId, setActiveId] = useState("hero");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    STOPS.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(stop.id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top compact header bar */}
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#2A241E]/15 bg-[#F4EFE6]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-mono tracking-wider text-[#2A241E] shadow-sm hover:border-[#C47D2B]/60 transition-colors"
          >
            <Compass className="w-3.5 h-3.5 text-[#C47D2B]" />
            <span className="font-semibold">ALMAN.TOUR</span>
          </button>

          <nav
            aria-label="Chapter quick navigation"
            className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-[#2A241E]/12 bg-[#F4EFE6]/85 backdrop-blur-md px-2 py-1 shadow-sm"
          >
            {STOPS.map((stop) => {
              const isActive = activeId === stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => scrollTo(stop.id)}
                  className={`px-2.5 py-1 rounded-full text-xs font-mono transition-colors ${
                    isActive
                      ? "bg-[#181512] text-[#F7F3EB]"
                      : "text-[#2A241E]/75 hover:text-[#2A241E] hover:bg-[#2A241E]/5"
                  }`}
                >
                  {stop.code} {stop.label}
                </button>
              );
            })}
          </nav>

          <Link
            href="/admin"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#2A241E]/15 bg-[#F4EFE6]/85 backdrop-blur-md px-3 py-1.5 text-xs font-mono text-[#2A241E]/80 hover:text-[#181512] hover:border-[#2A241E]/35 shadow-sm transition-colors"
          >
            <Lock className="w-3 h-3" />
            <span>Admin</span>
          </Link>
        </div>
        {/* Hairline scroll progress */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-[#C47D2B]/80 mt-2"
        />
      </header>

      {/* Mobile bottom floating chapter switcher */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-40 flex justify-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1 overflow-x-auto max-w-full rounded-full border border-[#2A241E]/15 bg-[#F7F3EB]/92 backdrop-blur-md px-2 py-1.5 shadow-lg">
          {STOPS.map((stop) => {
            const isActive = activeId === stop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => scrollTo(stop.id)}
                className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                  isActive
                    ? "bg-[#181512] text-[#F7F3EB]"
                    : "text-[#2A241E]/70"
                }`}
              >
                {stop.code}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
