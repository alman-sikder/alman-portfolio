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
  MessageCircle,
  ArrowDownRight,
  GripHorizontal,
  ShieldCheck,
  RotateCw,
  MapPin,
} from "lucide-react";
import type { HeroData } from "@/types/portfolio";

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

  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.9 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.9 });
  const springHoverX = useSpring(hoverX, { stiffness: 180, damping: 20 });
  const springHoverY = useSpring(hoverY, { stiffness: 180, damping: 20 });

  const rotateZ = useTransform(springX, [-180, 0, 180], [-12, 0, 12]);
  const dragRotateY = useTransform(springX, [-180, 0, 180], [-14, 0, 14]);
  const dragRotateX = useTransform(springY, [-140, 0, 140], [12, 0, -12]);
  const lanyardTilt = useTransform(springX, [-180, 0, 180], [16, 0, -16]);
  const sheenX = useTransform(springX, [-150, 0, 150], ["15%", "50%", "85%"]);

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
      className="relative flex flex-col items-center justify-start pt-0 pb-4 select-none"
    >
      {/* Woven Lanyard Strap */}
      <motion.div
        style={{ rotate: lanyardTilt, originY: 0 }}
        className="w-9 h-14 sm:h-16 rounded-b-md bg-gradient-to-b from-[#2A241E] via-[#2D4739] to-[#1D2A33] shadow-lg flex flex-col items-center justify-end pb-1.5 border-x border-[#D48C3B]/45 will-change-transform"
      >
        <div className="w-4 h-4 rounded-full border-2 border-[#D48C3B] bg-[#111211]" />
      </motion.div>

      {/* Metallic Swivel Clasp */}
      <div className="w-12 h-3.5 rounded-full bg-gradient-to-r from-[#6E6A63] via-[#F2EDE4] to-[#6E6A63] shadow-md -mt-1 z-10 border border-[#111211]/60" />

      {/* Draggable 3D Collar Card */}
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.45}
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
        whileDrag={{ scale: 1.05, cursor: "grabbing" }}
        onDragStart={() => setInteracted(true)}
        className="relative -mt-1 w-full max-w-[385px] cursor-grab active:cursor-grabbing will-change-transform"
      >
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
            className="relative overflow-hidden rounded-3xl border border-[#EDE8DF]/20 bg-gradient-to-br from-[#23211E] via-[#191816] to-[#121312] text-[#EDE8DF] p-6 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.65)]"
          >
            {/* Dynamic Holographic Sheen */}
            <motion.div
              aria-hidden="true"
              style={{ left: sheenX }}
              className="pointer-events-none absolute -top-24 h-64 w-32 -translate-x-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent blur-md"
            />

            {/* Punched Slot + Top ID Bar */}
            <div className="flex flex-col items-center mb-3">
              <div className="h-2.5 w-14 rounded-full bg-[#0A0B0A] border border-[#EDE8DF]/15 shadow-inner" />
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
                Current Build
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
                <MessageCircle className="w-4 h-4 text-[#7BC49A]" />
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

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#EDE8DF]/45">
              <GripHorizontal className="w-4 h-4" />
              <span>
                {interacted
                  ? "Spring physics active · flip icon for specs"
                  : "Drag, toss, or flip ID pass"}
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
                    COORDINATES
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#EDE8DF]">
                    <MapPin className="w-3.5 h-3.5 text-[#D48C3B]" />
                    Ramdia → Dhaka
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
                <MessageCircle className="w-4 h-4" />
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
