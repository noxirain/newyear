"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { BookOpen } from "lucide-react";
import { audioEngine } from "@/lib/audioEngine";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { FireworksIntro } from "./FireworksIntro";
import { AudioControls } from "./AudioControls";
import { OutroScene } from "./OutroScene";

const RealisticBook3D = dynamic(
  () => import("./RealisticBook3D").then((m) => m.RealisticBook3D),
  { ssr: false }
);

const BookReader = dynamic(
  () => import("./BookReader").then((m) => m.BookReader),
  { ssr: false }
);

type Stage = "fireworks" | "cover" | "reading" | "outro";

export function BookExperience() {
  const [stage, setStage] = useState<Stage>("fireworks");
  const [bookOpening, setBookOpening] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const webglSupported = useWebGLSupport();

  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    try {
      const saved = sessionStorage.getItem("book-audio-muted");
      if (saved === "true") setMuted(true);
    } catch {
      // ignore storage errors
    }

    return () => {
      mq.removeEventListener("change", onChange);
      audioEngine.dispose();
    };
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      audioEngine.setMuted(next);
      try {
        sessionStorage.setItem("book-audio-muted", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleOpenBook = useCallback(() => {
    audioEngine.unlock();
    audioEngine.setMuted(muted);
    if (!muted) {
      audioEngine.startMusic();
      audioEngine.playBookOpen();
    }

    setBookOpening(true);
    window.setTimeout(() => {
      setStage("reading");
      setBookOpening(false);
    }, reducedMotion ? 160 : 880);
  }, [muted, reducedMotion]);

  const handlePageTurn = useCallback(() => {
    audioEngine.playPageTurn();
  }, []);

  const handleBurst = useCallback(() => {
    audioEngine.playFireworkBurst();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {stage === "fireworks" && (
          <motion.div
            key="fireworks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <FireworksIntro
              onComplete={() => setStage("cover")}
              onSkip={() => setStage("cover")}
              onBurst={handleBurst}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}

        {stage === "cover" && (
          <motion.section
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="relative min-h-dvh w-full stage-emerald flex flex-col justify-between px-4 sm:px-8 safe-pt safe-pb safe-pl safe-pr overflow-hidden"
          >
            <header className="relative z-20 max-w-5xl w-full mx-auto flex items-center justify-between gap-2 py-1.5 sm:py-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C6A46A]">
                2027
              </span>
              <div className="flex items-center gap-2 sm:gap-3">
                <AudioControls muted={muted} onToggleMute={handleToggleMute} />
                <button
                  type="button"
                  onClick={() => setStage("fireworks")}
                  className="min-h-[40px] px-2 font-ui text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#F5EBD7]/75 hover:text-[#C6A46A] transition-colors cursor-pointer touch-manipulation"
                >
                  Replay Intro
                </button>
              </div>
            </header>

            <main className="relative z-10 flex-1 flex flex-col items-center justify-center gap-3 sm:gap-2 min-h-0 py-2">
              <div className="w-full max-w-3xl mx-auto">
                {webglSupported ? (
                  <RealisticBook3D
                    opening={bookOpening}
                    reducedMotion={reducedMotion}
                  />
                ) : (
                  <div className="w-full flex items-center justify-center py-4">
                    <div
                      className={`leather-cover w-[min(72vw,270px)] aspect-[3/4] rounded-[4px] border border-[#C6A46A]/55 p-4 flex flex-col items-center justify-between text-center shadow-[0_32px_64px_rgba(0,0,0,0.65)] transition-transform duration-700 ${
                        bookOpening ? "scale-105 opacity-0" : "scale-100 opacity-100"
                      }`}
                    >
                      <div className="w-full h-full border border-[#C6A46A]/50 p-4 flex flex-col items-center justify-between">
                        <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-[#C6A46A]">
                          · 2027 ·
                        </p>
                        <div className="space-y-2.5">
                          <h1 className="font-heading text-3xl foil-gold leading-[1.15]">
                            A Little Letter
                            <span className="block italic text-2xl mt-1">
                              of Appreciation
                            </span>
                          </h1>
                          <div className="gold-rule-cover w-16 mx-auto" />
                          <p className="font-editorial-quote italic text-lg text-[#F5EBD7]">
                            For Sharfa Ma&apos;am
                          </p>
                        </div>
                        <p className="font-ui text-[9.5px] uppercase tracking-[0.26em] text-[#C6A46A]">
                          Written by Aryan
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: bookOpening ? 0 : 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="flex flex-col items-center text-center gap-2.5 sm:gap-3 mt-1 px-2"
              >
                <button
                  type="button"
                  onClick={handleOpenBook}
                  className="btn-foil min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full px-8 sm:px-9 py-3.5 font-ui text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] cursor-pointer touch-manipulation"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Open Book</span>
                </button>
                <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#F5EBD7]/60 leading-relaxed">
                  Written by Aryan · Swipe pages to read
                </p>
              </motion.div>
            </main>

            <div className="h-1 sm:h-3" />
          </motion.section>
        )}

        {stage === "reading" && (
          <motion.div
            key="reading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <BookReader
              onBackToCover={() => setStage("cover")}
              onReplayIntro={() => setStage("fireworks")}
              onPageTurn={handlePageTurn}
              onFinishBook={() => setStage("outro")}
              muted={muted}
              onToggleMute={handleToggleMute}
            />
          </motion.div>
        )}

        {stage === "outro" && (
          <motion.div
            key="outro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
          >
            <OutroScene
              onOpenBookAgain={() => setStage("cover")}
              onReplayAll={() => setStage("fireworks")}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
