"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";

interface FireworksIntroProps {
  onComplete: () => void;
  onSkip: () => void;
  onBurst?: () => void;
  reducedMotion?: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  trail: { x: number; y: number }[];
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
}

const PALETTE = ["#f3dfb4", "#c6a46a", "#e8cb92", "#f5ebd7", "#b5844f"];

export function FireworksIntro({
  onComplete,
  onSkip,
  onBurst,
  reducedMotion = false,
}: FireworksIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Transition from fireworks -> 3D book reveal after ~6.8s (or quickly if reduced motion)
    const totalDuration = reducedMotion ? 1600 : 6800;
    const endTimer = window.setTimeout(onComplete, totalDuration);

    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) {
      return () => window.clearTimeout(endTimer);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return () => window.clearTimeout(endTimer);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sizeCanvas = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeCanvas();

    const onResize = () => {
      sizeCanvas();
    };
    window.addEventListener("resize", onResize);

    const stars: Star[] = Array.from({ length: 110 }, (_, i) => ({
      x: ((i * 97.3) % 100) / 100,
      y: ((i * 53.7) % 85) / 100,
      r: 0.7 + (i % 3) * 0.5,
      phase: i * 0.7,
    }));

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const launchRocket = (normX?: number) => {
      const startX = (normX ?? 0.18 + Math.random() * 0.64) * width;
      const targetY = (0.16 + Math.random() * 0.28) * height;
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(8.2 + Math.random() * 2.8),
        targetY,
        color,
        trail: [],
      });
    };

    const explode = (x: number, y: number, color: string) => {
      const isSmallScreen = width < 640;
      const count = isSmallScreen
        ? 44 + Math.floor(Math.random() * 18)
        : 64 + Math.floor(Math.random() * 28);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = 1.4 + Math.random() * 4.4;
        const life = 58 + Math.floor(Math.random() * 38);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          color: Math.random() > 0.28 ? color : "#f5ebd7",
          size: 1.2 + Math.random() * 1.8,
          trail: [],
        });
      }
      onBurst?.();
    };

    // Choreographed golden launches
    const launchTimes = [
      { t: 450, x: 0.3 },
      { t: 1150, x: 0.7 },
      { t: 1950, x: 0.5 },
      { t: 2800, x: 0.22 },
      { t: 3150, x: 0.78 },
      { t: 4100, x: 0.44 },
      { t: 4450, x: 0.58 },
    ];
    const timers = launchTimes.map(({ t, x }) =>
      window.setTimeout(() => launchRocket(x), t)
    );

    let rafId = 0;
    let tick = 0;

    const frame = () => {
      tick++;
      // Soft trail fade into deep midnight emerald
      ctx.fillStyle = "rgba(4, 18, 15, 0.24)";
      ctx.fillRect(0, 0, width, height);

      // Draw gentle stars
      stars.forEach((s) => {
        const alpha = 0.25 + 0.5 * Math.sin(tick * 0.03 + s.phase);
        ctx.fillStyle = `rgba(245, 235, 215, ${Math.max(0.1, alpha)})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Update rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;

        // Glow trail
        ctx.strokeStyle = "rgba(243, 223, 180, 0.65)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        r.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        ctx.fillStyle = "#fff5dc";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 6) p.trail.shift();
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.048;
        p.life -= 1;

        const alpha = Math.max(0, p.life / p.maxLife);
        if (p.trail.length > 1) {
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.55;
          ctx.lineWidth = p.size * 0.7;
          ctx.beginPath();
          p.trail.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        if (p.life <= 0) {
          sparks.splice(i, 1);
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    // Initial background fill
    ctx.fillStyle = "#04120f";
    ctx.fillRect(0, 0, width, height);
    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(endTimer);
      timers.forEach((id) => window.clearTimeout(id));
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [onComplete, onBurst, reducedMotion]);

  return (
    <section
      aria-label="New Year 2027 Celebration"
      className="fixed inset-0 z-50 bg-[#04120f] overflow-hidden flex flex-col items-center justify-center"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Centered metallic 2027 reveal */}
      <div className="relative z-10 text-center px-5 pointer-events-none select-none safe-pl safe-pr">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="font-ui text-[11px] sm:text-sm uppercase tracking-[0.38em] sm:tracking-[0.42em] text-[#C6A46A] mb-2 sm:mb-3"
        >
          Welcome To
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-6xl sm:text-8xl md:text-[7.5rem] font-normal tracking-[0.14em] sm:tracking-[0.18em] foil-gold drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
        >
          2027
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.65 }}
          className="font-editorial-quote italic text-xl sm:text-3xl text-[#F5EBD7]/90 mt-2.5 sm:mt-3"
        >
          A New Beginning — For Sharfa Ma&apos;am
        </motion.p>
      </div>

      {/* Skip Intro always visible */}
      <button
        type="button"
        onClick={onSkip}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] sm:right-10 z-20 min-h-[44px] rounded-full border border-[#C6A46A]/45 bg-[#071D19]/75 backdrop-blur-md px-5 py-2 font-ui text-[11px] uppercase tracking-[0.24em] text-[#F5EBD7]/90 hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors cursor-pointer touch-manipulation"
      >
        Skip Intro
      </button>
    </section>
  );
}
