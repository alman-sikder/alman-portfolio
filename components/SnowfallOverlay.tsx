"use client";

import { useEffect, useRef } from "react";

interface SnowfallOverlayProps {
  height?: number;
  density?: number;
  className?: string;
}

export function SnowfallOverlay({
  height = 170,
  density = 46,
  className = "",
}: SnowfallOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    canvas.height = height;

    const cols = Math.max(40, Math.floor(width / 10));
    const pile = new Float32Array(cols).fill(0);
    const pointer = { x: -999, y: -999, active: false };

    const flakes = Array.from({ length: density }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.1,
      vy: 0.45 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.35 + Math.random() * 0.55,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      canvas.height = height;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        // Repel / swirl gently near cursor
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 85 && dist > 1) {
            const push = ((85 - dist) / 85) * 1.9;
            f.vx += (dx / dist) * push * 0.35;
            f.vy += (dy / dist) * push * 0.18;
          }
        }

        // Clamp velocity back toward natural fall
        f.vx *= 0.96;
        f.vy = Math.min(2.2, Math.max(0.35, f.vy * 0.98 + 0.015));

        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.03) * 0.18;
        if (f.x < 0) f.x = width;
        if (f.x > width) f.x = 0;

        const col = Math.min(
          cols - 1,
          Math.max(0, Math.floor((f.x / width) * cols))
        );
        const floorY = height - pile[col];

        if (f.y >= floorY) {
          if (pile[col] < 16) {
            pile[col] += 0.28;
            if (col > 0) pile[col - 1] += 0.12;
            if (col < cols - 1) pile[col + 1] += 0.12;
          }
          f.y = -4;
          f.x = Math.random() * width;
          f.vy = 0.45 + Math.random() * 0.75;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(237, 232, 223, ${f.alpha})`;
        ctx.fill();
      }

      // Draw accumulated snow bank along ledge
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < cols; i++) {
        const px = (i / (cols - 1)) * width;
        const py = height - pile[i];
        ctx.lineTo(px, py);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, height - 18, 0, height);
      grad.addColorStop(0, "rgba(237, 232, 223, 0.26)");
      grad.addColorStop(1, "rgba(237, 232, 223, 0.04)");
      ctx.fillStyle = grad;
      ctx.fill();

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [height, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full block ${className}`}
      style={{ height }}
    />
  );
}
