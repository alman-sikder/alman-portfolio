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

  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.85 });
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.85 });
  const springHoverX = useSpring(hoverX, { stiffness: 200, damping: 22 });
  const springHoverY = useSpring(hoverY, { stiffness: 200, damping: 22 });

  const rotateZ = useTransform(springX, [-160, 0, 160], [-10, 0, 10]);
  const dragRotateY = useTransform(springX, [-160, 0, 160], [-12, 0, 12]);
  const dragRotateX = useTransform(springY, [-120, 0, 120], [10, 0, -10]);
  const lanyardTilt = useTransform(springX, [-160, 0, 160], [14, 0, -14]);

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
    hoverX.set(px * 10);
    hoverY.set(-py * 10);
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
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <div
      ref={constraintsRef}
      className="relative flex flex-col items-center justify-center py-6 sm:py-10 select-none"
    >
      {/* Lanyard strap */}
      <motion.div
        style={{ rotate: lanyardTilt, originY: 0 }}
        className="w-7 h-16 sm:h-20 rounded-b-md bg-gradient-to-b from-[#181512] via-[#2D4739] to-[#181512] shadow-md flex flex-col items-center justify-end pb-1.5 border-x border-[#C47D2B]/35 will-change-transform"
      >
        <div className="w-3.5 h-3.5 rounded-full border-2 border-[#C47D2B] bg-[#F7F3EB]" />
      </motion.div>

      {/* Metal clip */}
      <div className="w-10 h-3 rounded-full bg-gradient-to-r from-[#8E8B84] via-[#E5E2DC] to-[#8E8B84] shadow-sm -mt-1 z-10 border border-[#181512]/25" />

      {/* Draggable Physics Collar Card */}
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.42}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 260, bounceDamping: 19 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          x,
          y,
          rotateZ,
          rotateX: combinedRotateX,
          rotateY: combinedRotateY,
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.015 }}
        whileDrag={{ scale: 1.045, cursor: "grabbing" }}
        onDragStart={() => setInteracted(true)}
        className="relative -mt-1 w-full max-w-[340px] sm:max-w-[368px] cursor-grab active:cursor-grabbing will-change-transform"
      >
        {/* Inner Flip Container */}
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full"
        >
          {/* FRONT FACE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="rounded-3xl border border-[#181512]/15 bg-[#F7F3EB]/94 backdrop-blur-xl p-5 shadow-[0_26px_60px_-18px_rgba(24,21,18,0.28)]"
          >
            {/* Top slot & ID header */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#181512]/10">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#2D4739]" />
                <span className="font-mono text-[11px] tracking-widest uppercase text-[#181512]/70">
                  {hero.collarCard.idCode}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#2D4739]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#2D4739]">
                  <ShieldCheck className="w-3 h-3" />
                  {hero.collarCard.clearance}
                </span>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setFlipped(true)}
                  className="rounded-full p-1.5 bg-[#181512]/[0.06] text-[#181512]/75 hover:bg-[#181512] hover:text-[#F7F3EB] transition-colors"
                  title="Flip pass to inspect credentials"
                  aria-label="Flip pass"
                >
                  <RotateCw className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Portrait + Identity */}
            <div className="mt-4 flex gap-4 items-center">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#181512]/15 bg-[#EFECE6] shadow-inner">
                <Image
                  src={hero.portraitPath}
                  alt={`${hero.name} portrait`}
                  fill
                  sizes="96px"
                  className="object-cover object-[78%_14%]"
                  priority
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold text-[#181512] leading-tight">
                  {hero.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#2D4739] leading-snug">
                  {hero.roleLine}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-[#181512]/65">
                  {hero.collarCard.quickFact}
                </p>
              </div>
            </div>

            {/* Live Telemetry Note */}
            <div className="mt-4 rounded-2xl bg-[#181512]/[0.04] border border-[#181512]/8 px-3.5 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#C47D2B]">
                Active Focus
              </p>
              <p className="mt-0.5 text-xs text-[#181512]/85 leading-relaxed">
                {hero.collarCard.statusNote}
              </p>
            </div>

            {/* Quick Action Triggers */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={copyEmail}
                className="neu-pill flex flex-col items-center justify-center gap-1 rounded-2xl py-2.5 px-2 text-[11px] font-medium text-[#181512] hover:bg-[#EAE3D5] transition-colors"
                title="Copy email address"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#2D4739]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#181512]/75" />
                )}
                <span>{copied ? "Copied" : "Email"}</span>
              </button>

              <a
                href={hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="neu-pill flex flex-col items-center justify-center gap-1 rounded-2xl py-2.5 px-2 text-[11px] font-medium text-[#2D4739] hover:bg-[#EAE3D5] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={onJumpToVentures}
                className="neu-pill flex flex-col items-center justify-center gap-1 rounded-2xl py-2.5 px-2 text-[11px] font-medium text-[#C47D2B] hover:bg-[#EAE3D5] transition-colors"
              >
                <ArrowDownRight className="w-3.5 h-3.5" />
                <span>Ventures</span>
              </button>
            </div>

            {/* Drag hint */}
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-mono text-[#181512]/45">
              <GripHorizontal className="w-3.5 h-3.5" />
              <span>
                {interacted
                  ? "Elastic spring active · tap flip icon"
                  : "Drag, toss, or flip badge"}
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
            className="absolute inset-0 rounded-3xl border border-[#ECE8E1]/15 bg-[#181512] text-[#F7F3EB] p-5 shadow-[0_26px_60px_-18px_rgba(24,21,18,0.38)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#F7F3EB]/12 pb-3">
                <span className="font-mono text-[11px] tracking-widest uppercase text-[#C47D2B]">
                  CREDENTIAL SPEC · {hero.collarCard.idCode}
                </span>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setFlipped(false)}
                  className="rounded-full p-1.5 bg-[#F7F3EB]/10 text-[#F7F3EB] hover:bg-[#C47D2B] hover:text-[#181512] transition-colors"
                  title="Flip back to front"
                  aria-label="Flip back"
                >
                  <RotateCw className="w-3 h-3" />
                </button>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-[#F7F3EB]/10 pb-2">
                  <span className="font-mono text-[#F7F3EB]/55">ORIGIN</span>
                  <span className="inline-flex items-center gap-1 font-mono text-[#F7F3EB]">
                    <MapPin className="w-3 h-3 text-[#C47D2B]" />
                    Ramdia → Dhaka
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#F7F3EB]/10 pb-2">
                  <span className="font-mono text-[#F7F3EB]/55">BENCHMARKS</span>
                  <span className="font-mono text-[#ECE8E1]">
                    SAT 1530 · IELTS 7.0
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#F7F3EB]/10 pb-2">
                  <span className="font-mono text-[#F7F3EB]/55">TRACK</span>
                  <span className="font-mono text-[#ECE8E1]">
                    DU Meteorology · CEO
                  </span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="font-mono text-[#F7F3EB]/55">MOTTO</span>
                  <span className="font-serif italic text-[#C47D2B]">
                    “{hero.motto}”
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href={hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2D4739] py-2.5 text-xs font-mono text-[#F7F3EB] hover:bg-[#3A5A48] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Direct WhatsApp ({hero.whatsappNumber})</span>
              </a>
              <p className="text-center font-mono text-[10px] text-[#F7F3EB]/40">
                Tap rotate icon to return to front
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
