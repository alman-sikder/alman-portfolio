"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Copy,
  Check,
  ArrowDownRight,
  GripHorizontal,
  ShieldCheck,
  RotateCw,
  MapPin,
} from "lucide-react";
import type { HeroData } from "@/types/portfolio";
import { WhatsAppLogo } from "./BrandIcons";

interface PhysicsCollarCardProps {
  hero: HeroData;
  onJumpToVentures?: () => void;
}

export function PhysicsCollarCard({
  hero,
  onJumpToVentures,
}: PhysicsCollarCardProps) {
  const [copied, setCopied] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const hoverX = useMotionValue(0);
  const hoverY = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 210, damping: 18, mass: 0.95 });
  const springY = useSpring(y, { stiffness: 210, damping: 18, mass: 0.95 });
  const springHoverX = useSpring(hoverX, { stiffness: 180, damping: 20 });
  const springHoverY = useSpring(hoverY, { stiffness: 180, damping: 20 });

  const rotateZ = useTransform(springX, [-180, 0, 180], [-10, 0, 10]);
  const dragRotateY = useTransform(springX, [-180, 0, 180], [-14, 0, 14]);
  const dragRotateX = useTransform(springY, [-140, 0, 140], [12, 0, -12]);
  const sheenX = useTransform(springX, [-150, 0, 150], ["10%", "50%", "90%"]);

  // Realistic flat woven lanyard strap polygon/ribbon path that bends, twists & stretches naturally
  const leftStrapFill = useTransform(
    [springX, springY],
    ([dx, dy]: number[]) => {
      const ex = 220 + dx;
      const ey = Math.max(16, 72 + dy);
      const mx = 220 + dx * 0.45;
      const my = ey * 0.5;
      // Wide flat ribbon (18px at top, tapers smoothly to 12px at clasp)
      return `M 196 0 Q ${mx - 12} ${my} ${ex - 7} ${ey} L ${ex - 1} ${ey} Q ${mx - 2} ${my} 211 0 Z`;
    }
  );

  const rightStrapFill = useTransform(
    [springX, springY],
    ([dx, dy]: number[]) => {
      const ex = 220 + dx;
      const ey = Math.max(16, 72 + dy);
      const mx = 220 + dx * 0.45;
      const my = ey * 0.5;
      return `M 229 0 Q ${mx + 2} ${my} ${ex + 1} ${ey} L ${ex + 7} ${ey} Q ${mx + 12} ${my} 244 0 Z`;
    }
  );

  const leftSeamPath = useTransform(
    [springX, springY],
    ([dx, dy]: number[]) => {
      const ex = 220 + dx;
      const ey = Math.max(16, 72 + dy);
      const mx = 220 + dx * 0.45;
      const my = ey * 0.5;
      return `M 203 0 Q ${mx - 7} ${my} ${ex - 4} ${ey}`;
    }
  );

  const rightSeamPath = useTransform(
    [springX, springY],
    ([dx, dy]: number[]) => {
      const ex = 220 + dx;
      const ey = Math.max(16, 72 + dy);
      const mx = 220 + dx * 0.45;
      const my = ey * 0.5;
      return `M 237 0 Q ${mx + 7} ${my} ${ex + 4} ${ey}`;
    }
  );

  const combinedRotateX = useTransform(
    [dragRotateX, springHoverY],
    ([dx, hy]: number[]) => dx + hy
  );
  const combinedRotateY = useTransform(
    [dragRotateY, springHoverX],
    ([dy, hx]: number[]) => dy + hx
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    hoverX.set(px * 12);
    hoverY.set(-py * 12);
  };

  const handlePointerLeave = () => {
    hoverX.set(0);
    hoverY.set(0);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(hero.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div
      ref={constraintsRef}
      className="relative flex flex-col items-center justify-start pt-16 pb-6 select-none w-full"
    >
      {/* Realistic Woven Nylon Lanyard Tether with Herringbone Texture & Specular Lighting */}
      <svg
        aria-hidden="true"
        viewBox="0 0 440 360"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[440px] h-[360px] overflow-visible z-0"
        fill="none"
      >
        <defs>
          <pattern
            id="nylonWeave"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <rect width="6" height="6" fill="#1C2822" />
            <rect width="3" height="6" fill="#24352D" />
            <line
              x1="0"
              y1="0"
              x2="6"
              y2="0"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="strapLighting" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
            <stop offset="45%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.4)" />
          </linearGradient>
          <filter id="strapShadow" x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="4"
              floodColor="#000000"
              floodOpacity="0.55"
            />
          </filter>
        </defs>

        <g filter="url(#strapShadow)">
          <motion.path d={leftStrapFill} fill="url(#nylonWeave)" />
          <motion.path d={leftStrapFill} fill="url(#strapLighting)" />
          <motion.path
            d={leftSeamPath}
            stroke="rgba(212,140,59,0.45)"
            strokeWidth="0.9"
            strokeDasharray="2.5 2.5"
          />

          <motion.path d={rightStrapFill} fill="url(#nylonWeave)" />
          <motion.path d={rightStrapFill} fill="url(#strapLighting)" />
          <motion.path
            d={rightSeamPath}
            stroke="rgba(212,140,59,0.45)"
            strokeWidth="0.9"
            strokeDasharray="2.5 2.5"
          />
        </g>
      </svg>

      {/* Draggable 3D Collar Card + Realistic Brushed-Steel Swivel Clasp */}
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.48}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 240, bounceDamping: 18 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          x,
          y,
          rotateZ,
          rotateX: combinedRotateX,
          rotateY: combinedRotateY,
          transformPerspective: 1100,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        whileDrag={{ scale: 1.045, cursor: "grabbing" }}
        onDragStart={() => setInteracted(true)}
        className="relative z-10 w-full max-w-[385px] cursor-grab active:cursor-grabbing will-change-transform"
      >
        {/* Brushed Steel Swivel Clasp & Crimped Collar */}
        <div className="flex flex-col items-center -mb-2.5 relative z-20 pointer-events-none">
          <div className="w-7 h-3.5 rounded-t-md bg-gradient-to-b from-[#3A3834] to-[#1A1917] border border-[#D48C3B]/40 shadow-md" />
          <div className="w-4 h-3 -mt-0.5 rounded-sm bg-gradient-to-r from-[#585652] via-[#E8E5DF] to-[#4E4C48] border border-black/40 shadow-sm" />
          <div className="w-10 h-3 -mt-0.5 rounded-full bg-gradient-to-r from-[#4A4844] via-[#F2EFE9] to-[#4A4844] shadow-[0_3px_6px_rgba(0,0,0,0.5)] border border-black/50" />
        </div>

        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full"
        >
          {/* FRONT FACE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="relative overflow-hidden rounded-3xl border border-[#EDE8DF]/22 bg-gradient-to-br from-[#23211E] via-[#191816] to-[#111211] text-[#EDE8DF] p-6 pt-5 shadow-[0_34px_75px_-15px_rgba(0,0,0,0.75)]"
          >
            {/* Specular Light Reflection */}
            <motion.div
              aria-hidden="true"
              style={{ left: sheenX }}
              className="pointer-events-none absolute -top-24 h-72 w-36 -translate-x-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent blur-md"
            />

            {/* Punched Slot */}
            <div className="flex flex-col items-center mb-3">
              <div className="h-2.5 w-14 rounded-full bg-[#090A09] border border-[#EDE8DF]/20 shadow-inner" />
            </div>

            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#EDE8DF]/12">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#4D7C62] animate-pulse" />
                <span className="font-mono text-xs tracking-widest uppercase text-[#EDE8DF]/80">
                  {hero.collarCard.idCode}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D48C3B]/15 border border-[#D48C3B]/35 px-3 py-1 font-mono text-[11px] font-medium text-[#D48C3B]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {hero.collarCard.clearance}
                </span>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setFlipped(true)}
                  className="rounded-full p-2 bg-[#EDE8DF]/10 text-[#EDE8DF] hover:bg-[#D48C3B] hover:text-[#111211] transition-colors"
                  title="Flip ID pass"
                  aria-label="Flip ID pass"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Portrait + Identity */}
            <div className="mt-5 flex gap-4 items-center">
              <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#D48C3B]/45 bg-[#121312] shadow-lg">
                <Image
                  src={hero.portraitPath}
                  alt={`${hero.name} portrait`}
                  fill
                  sizes="112px"
                  className="object-cover object-[78%_14%]"
                  priority
                />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-2xl font-semibold text-[#EDE8DF] leading-tight">
                  {hero.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#D48C3B] leading-snug">
                  CEO · Researcher · Builder
                </p>
                <p className="mt-2 font-mono text-xs text-[#EDE8DF]/70">
                  {hero.collarCard.quickFact}
                </p>
              </div>
            </div>

            {/* Active Telemetry Strip */}
            <div className="mt-5 rounded-2xl bg-[#0D0E0D]/80 border border-[#EDE8DF]/10 px-4 py-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#4D7C62]">
                Current Focus
              </p>
              <p className="mt-1 text-sm text-[#EDE8DF]/90 leading-snug">
                {hero.collarCard.statusNote}
              </p>
            </div>

            {/* Quick Action Triggers */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={copyEmail}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#EDE8DF]/12 bg-[#EDE8DF]/[0.06] py-2.5 px-2 text-xs font-medium text-[#EDE8DF] hover:bg-[#EDE8DF]/15 transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#4D7C62]" />
                ) : (
                  <Copy className="w-4 h-4 text-[#D48C3B]" />
                )}
                <span>{copied ? "Copied" : "Email"}</span>
              </button>

              <a
                href={hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#4D7C62]/40 bg-[#4D7C62]/20 py-2.5 px-2 text-xs font-medium text-[#EDE8DF] hover:bg-[#4D7C62]/35 transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={onJumpToVentures}
                className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-[#D48C3B]/35 bg-[#D48C3B]/15 py-2.5 px-2 text-xs font-medium text-[#D48C3B] hover:bg-[#D48C3B]/25 transition-colors"
              >
                <ArrowDownRight className="w-4 h-4" />
                <span>Ventures</span>
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#EDE8DF]/50">
              <GripHorizontal className="w-4 h-4" />
              <span>
                {interacted
                  ? "Woven tether active · tap rotate icon to flip"
                  : "Pull, toss, or flip ID badge"}
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 rounded-3xl border border-[#D48C3B]/30 bg-[#141514] text-[#EDE8DF] p-6 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.7)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#EDE8DF]/12 pb-3.5">
                <span className="font-mono text-xs tracking-widest uppercase text-[#D48C3B]">
                  SPEC SHEET · {hero.collarCard.idCode}
                </span>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setFlipped(false)}
                  className="rounded-full p-2 bg-[#EDE8DF]/10 text-[#EDE8DF] hover:bg-[#D48C3B] hover:text-[#111211] transition-colors"
                  title="Flip back to front"
                  aria-label="Flip back"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[#EDE8DF]/10 pb-2.5">
                  <span className="font-mono text-xs text-[#EDE8DF]/55">
                    LOCATION
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#EDE8DF]">
                    <MapPin className="w-3.5 h-3.5 text-[#D48C3B]" />
                    {hero.location}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EDE8DF]/10 pb-2.5">
                  <span className="font-mono text-xs text-[#EDE8DF]/55">
                    BENCHMARKS
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#7BC49A]">
                    SAT 1530 · IELTS 7.0
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#EDE8DF]/10 pb-2.5">
                  <span className="font-mono text-xs text-[#EDE8DF]/55">
                    DEGREE
                  </span>
                  <span className="font-mono text-xs text-[#EDE8DF]">
                    B.Sc. Meteorology, DU
                  </span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="font-mono text-xs text-[#EDE8DF]/55">
                    MOTTO
                  </span>
                  <span className="font-serif italic text-base text-[#D48C3B]">
                    “{hero.motto}”
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4D7C62] py-3 text-xs font-mono font-semibold text-[#111211] hover:bg-[#629B7B] transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" />
                <span>WhatsApp Direct ({hero.whatsappNumber})</span>
              </a>
              <p className="text-center font-mono text-[11px] text-[#EDE8DF]/45">
                Tap rotate icon to return
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
