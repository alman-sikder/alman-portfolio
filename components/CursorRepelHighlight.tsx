"use client";

import { useEffect, useRef } from "react";

interface CursorRepelHighlightProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
}

export function CursorRepelHighlight({
  children,
  className = "",
  accentColor = "rgba(212, 140, 59, 0.9)",
}: CursorRepelHighlightProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let w = (canvas.width = container.offsetWidth);
    let h = (canvas.height = container.offsetHeight);

    const nodes = Array.from({ length: 26 }, () => {
      const ox = Math.random() * w;
      const oy = Math.random() * h;
      return {
        ox,
        oy,
        x: ox,
        y: oy,
        vx: 0,
        vy: 0,
        r: 1.5 + Math.random() * 1.8,
      };
    });

    const onResize = () => {
      if (!container || !canvas) return;
      w = canvas.width = container.offsetWidth;
      h = canvas.height = container.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const { x: mx, y: my, active } = pointerRef.current;

      for (const n of nodes) {
        if (active) {
          const dx = n.x - mx;
          const dy = n.y - my;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 95;
          if (dist < repelRadius && dist > 0.5) {
            const force = ((repelRadius - dist) / repelRadius) * 2.6;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        // Spring back to origin
        n.vx += (n.ox - n.x) * 0.045;
        n.vy += (n.oy - n.y) * 0.045;
        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x += n.vx;
        n.y += n.vy;

        const disp = Math.hypot(n.x - n.ox, n.y - n.oy);
        const glow = Math.min(1, 0.25 + disp / 25);

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = accentColor.replace(/[\d.]+\)$/, `${glow})`);
        ctx.fill();
      }

      if (active) {
        const radial = ctx.createRadialGradient(mx, my, 4, mx, my, 120);
        radial.addColorStop(0, "rgba(212, 140, 59, 0.14)");
        radial.addColorStop(1, "rgba(212, 140, 59, 0)");
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, w, h);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [accentColor]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className={`relative ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full z-0"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
