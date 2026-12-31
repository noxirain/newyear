"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { BookOpen, RotateCcw } from "lucide-react";

interface OutroSceneProps {
  onOpenBookAgain: () => void;
  onReplayAll: () => void;
  reducedMotion?: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
}

/**
 * Memorable Final 2027 Celebration Outro
 * Darkened emerald & burgundy night, gentle ascending golden particles,
 * soft distant celebration fireworks, and sculpted 3D-feel 2027 display.
 */
export function OutroScene({
  onOpenBookAgain,
  onReplayAll,
  reducedMotion = false,
}: OutroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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
    window.addEventListener("resize", sizeCanvas);

    const embers = Array.from({ length: width < 640 ? 34 : 58 }, (_, i) => ({
      x: ((i * 73.1) % 100) / 100,
      y: Math.random(),
      r: 0.9 + (i % 3) * 0.72,
      vy: 0.00028 + (i % 5) * 0.00014,
      vx: (i % 2 === 0 ? 1 : -1) * (0.00008 + (i % 3) * 0.00004),
      phase: i * 0.9,
    }));

    const sparks: Spark[] = [];
    const palette = ["#f6e4bc", "#e7c98d", "#c5a16b", "#f6efdf"];

    const spawnBurst = () => {
      const cx = (0.16 + Math.random() * 0.68) * width;
      const cy = (0.12 + Math.random() * 0.34) * height;
      const count = width < 640 ? 28 : 44;
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 0.8 + Math.random() * 2.8;
        const life = 58 + Math.floor(Math.random() * 34);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          color: Math.random() > 0.3 ? color : "#f6efdf",
        });
      }
    };

    const burstInterval = window.setInterval(spawnBurst, 2600);
    const firstBurst = window.setTimeout(spawnBurst, 700);

    let rafId = 0;
    let tick = 0;

    const frame = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      // Gentle ascending golden embers
      embers.forEach((e) => {
        e.y -= e.vy;
        e.x += e.vx + Math.sin(tick * 0.012 + e.phase) * 0.00014;
        if (e.y < -0.05) {
          e.y = 1.05;
          e.x = Math.random();
        }
        const alpha = 0.22 + 0.36 * Math.sin(tick * 0.025 + e.phase);
        const grad = ctx.createRadialGradient(
          e.x * width,
          e.y * height,
          0,
          e.x * width,
          e.y * height,
          e.r * 3.8
        );
        grad.addColorStop(0, `rgba(246, 228, 188, ${Math.max(0.08, alpha)})`);
        grad.addColorStop(1, "rgba(197, 161, 107, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x * width, e.y * height, e.r * 3.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Soft distant celebration firework sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.968;
        s.vy = s.vy * 0.968 + 0.032;
        s.life -= 1;
        const alpha = Math.max(0, (s.life / s.maxLife) * 0.72);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        if (s.life <= 0) sparks.splice(i, 1);
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.clearInterval(burstInterval);
      window.clearTimeout(firstBurst);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", sizeCanvas);
    };
  }, [reducedMotion]);

  return (
    <section
      aria-label="Happy New Year 2027 Celebration"
      className="relative min-h-dvh w-full overflow-hidden flex flex-col items-center justify-center px-5 sm:px-10 py-10 sm:py-14 safe-pt safe-pb safe-pl safe-pr text-center"
      style={{
        background:
          "linear-gradient(180deg, #040f0c 0%, #071d19 38%, #123b30 72%, #3a232a 92%, #542d36 100%)",
      }}
    >
      {/* Subtle warm champagne horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(231, 201, 141, 0.28) 0%, rgba(197, 161, 107, 0.1) 42%, transparent 72%)",
        }}
      />

      {/* Ascending embers & soft distant fireworks */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      <div className="relative z-10 max-w-xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-ui text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#E7C98D] mb-2 sm:mb-3"
        >
          Happy New Year
        </motion.p>

        {/* Sculpted 3D metallic 2027 centerpiece */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.88, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.25, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-7xl sm:text-8xl md:text-[7.5rem] font-semibold tracking-[0.14em] foil-3d leading-none mb-3 sm:mb-4 select-none"
        >
          2027
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="font-editorial-quote italic text-2xl sm:text-3xl text-[#F6EFDF]"
        >
          For Sharfa Ma&apos;am
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.0, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="gold-rule-cover w-24 sm:w-28 mx-auto my-6 sm:my-7 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.05 }}
          className="text-[14.5px] sm:text-[17px] leading-[1.82] text-[#F6EFDF]/90 max-w-md mx-auto"
        >
          May this year bring you happiness, peace, opportunities, success and
          everything you have been hoping for.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.35 }}
          className="mt-7 sm:mt-8 space-y-1"
        >
          <p className="font-editorial-quote italic text-lg sm:text-xl text-[#E7C98D]/90">
            With warm wishes,
          </p>
          <p className="font-ui text-sm sm:text-base font-semibold uppercase tracking-[0.34em] text-[#F6EFDF]">
            Aryan
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.65 }}
          className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 max-w-xs sm:max-w-none mx-auto"
        >
          <button
            type="button"
            onClick={onOpenBookAgain}
            className="btn-foil w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-ui text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer touch-manipulation"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Again</span>
          </button>

          <button
            type="button"
            onClick={onReplayAll}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A16B]/50 bg-[#071D19]/65 px-6 py-3 font-ui text-xs uppercase tracking-[0.2em] text-[#F6EFDF] hover:border-[#E7C98D] hover:text-[#E7C98D] transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay Celebration</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
