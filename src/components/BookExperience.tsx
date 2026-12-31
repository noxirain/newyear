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

  // Sound is enabled by default until the visitor chooses to mute it
  const [muted, setMuted] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [fireworksEnabled, setFireworksEnabled] = useState(true);
  const [volume, setVolume] = useState(0.72);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    try {
      const savedVol = sessionStorage.getItem("book-audio-volume");
      if (savedVol) {
        const parsed = parseFloat(savedVol);
        if (!Number.isNaN(parsed)) {
          setVolume(parsed);
          audioEngine.setVolume(parsed);
        }
      }
      if (sessionStorage.getItem("book-audio-music") === "false") {
        setMusicEnabled(false);
        audioEngine.setMusicEnabled(false);
      }
      if (sessionStorage.getItem("book-audio-sfx") === "false") {
        setSfxEnabled(false);
        audioEngine.setSfxEnabled(false);
      }
      if (sessionStorage.getItem("book-audio-fireworks") === "false") {
        setFireworksEnabled(false);
        audioEngine.setFireworksEnabled(false);
      }
    } catch {
      // ignore storage errors
    }

    return () => {
      mq.removeEventListener("change", onChange);
      audioEngine.dispose();
    };
  }, []);

  // Automatically start sound on load (when allowed) or on the first user gesture
  useEffect(() => {
    if (muted) return;

    audioEngine.setMuted(false);
    audioEngine.startMusic();

    const tryUnlock = () => {
      void audioEngine.unlock().then((ok) => {
        if (ok) {
          audioEngine.startMusic();
          window.removeEventListener("pointerdown", tryUnlock);
          window.removeEventListener("touchstart", tryUnlock);
          window.removeEventListener("click", tryUnlock);
          window.removeEventListener("keydown", tryUnlock);
        }
      });
    };

    window.addEventListener("pointerdown", tryUnlock, { passive: true });
    window.addEventListener("touchstart", tryUnlock, { passive: true });
    window.addEventListener("click", tryUnlock, { passive: true });
    window.addEventListener("keydown", tryUnlock, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", tryUnlock);
      window.removeEventListener("touchstart", tryUnlock);
      window.removeEventListener("click", tryUnlock);
      window.removeEventListener("keydown", tryUnlock);
    };
  }, [muted]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) void audioEngine.unlock();
      audioEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      audioEngine.setMusicEnabled(next);
      try {
        sessionStorage.setItem("book-audio-music", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      audioEngine.setSfxEnabled(next);
      try {
        sessionStorage.setItem("book-audio-sfx", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleToggleFireworks = useCallback(() => {
    setFireworksEnabled((prev) => {
      const next = !prev;
      audioEngine.setFireworksEnabled(next);
      try {
        sessionStorage.setItem("book-audio-fireworks", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleVolumeChange = useCallback((vol: number) => {
    setVolume(vol);
    audioEngine.setVolume(vol);
    try {
      sessionStorage.setItem("book-audio-volume", String(vol));
    } catch {
      // ignore
    }
    if (vol > 0 && muted) {
      void audioEngine.unlock();
      setMuted(false);
      audioEngine.setMuted(false);
    }
  }, [muted]);

  const handleBeginReading = useCallback(() => {
    void audioEngine.unlock();
    if (!muted) {
      if (musicEnabled) audioEngine.startMusic();
      audioEngine.playBookOpen();
    }

    setBookOpening(true);
    window.setTimeout(() => {
      setStage("reading");
      setBookOpening(false);
    }, reducedMotion ? 160 : 900);
  }, [muted, musicEnabled, reducedMotion]);

  const handlePageTurn = useCallback((isNewChapter: boolean) => {
    audioEngine.playPageTurn();
    if (isNewChapter) {
      audioEngine.playChapterTransition();
    }
  }, []);

  const handleFinishBook = useCallback(() => {
    audioEngine.playBookClose();
    window.setTimeout(() => {
      audioEngine.playFinalCelebration();
    }, 350);
    setStage("outro");
  }, []);

  const handleBurst = useCallback(() => {
    audioEngine.playFireworkBurst();
  }, []);

  const handleLaunch = useCallback(() => {
    audioEngine.playFireworkLaunch();
  }, []);

  const handleBackToCover = useCallback(() => {
    audioEngine.playBookClose();
    setStage("cover");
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
            transition={{ duration: 0.72 }}
          >
            <FireworksIntro
              onComplete={() => setStage("cover")}
              onSkip={() => setStage("cover")}
              onLaunch={handleLaunch}
              onBurst={handleBurst}
              soundOn={!muted && fireworksEnabled}
              onToggleSound={handleToggleMute}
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
            transition={{ duration: 0.68 }}
            className="relative min-h-dvh w-full stage-emerald flex flex-col justify-between px-4 sm:px-8 safe-pt safe-pb safe-pl safe-pr overflow-x-clip"
          >
            <header className="relative z-20 max-w-5xl w-full mx-auto flex items-center justify-between gap-2 py-1.5 sm:py-2">
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.34em] text-[#E7C98D]">
                2027
              </span>
              <div className="flex items-center gap-2 sm:gap-3">
                <AudioControls
                  muted={muted}
                  musicEnabled={musicEnabled}
                  sfxEnabled={sfxEnabled}
                  fireworksEnabled={fireworksEnabled}
                  volume={volume}
                  onToggleMute={handleToggleMute}
                  onToggleMusic={handleToggleMusic}
                  onToggleSfx={handleToggleSfx}
                  onToggleFireworks={handleToggleFireworks}
                  onVolumeChange={handleVolumeChange}
                />
                <button
                  type="button"
                  onClick={() => setStage("fireworks")}
                  className="min-h-[40px] px-2 font-ui text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#F6EFDF]/75 hover:text-[#E7C98D] transition-colors cursor-pointer touch-manipulation"
                >
                  Replay Intro
                </button>
              </div>
            </header>

            <main className="relative z-10 flex-1 flex flex-col items-center justify-center gap-2.5 sm:gap-2 min-h-0 py-1">
              <div className="w-full max-w-3xl mx-auto">
                {webglSupported ? (
                  <RealisticBook3D
                    opening={bookOpening}
                    reducedMotion={reducedMotion}
                  />
                ) : (
                  <div className="w-full flex items-center justify-center py-4">
                    <div
                      className={`leather-cover w-[min(72vw,270px)] aspect-[3/4] rounded-[4px] border border-[#C5A16B]/60 p-4 flex flex-col items-center justify-between text-center shadow-[0_32px_64px_rgba(0,0,0,0.68)] transition-transform duration-700 ${
                        bookOpening ? "scale-105 opacity-0" : "scale-100 opacity-100"
                      }`}
                    >
                      <div className="w-full h-full border border-[#C5A16B]/50 p-4 flex flex-col items-center justify-between">
                        <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-[#E7C98D]">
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
                          <p className="font-editorial-quote italic text-lg text-[#F6EFDF]">
                            For Sharfa Ma&apos;am
                          </p>
                        </div>
                        <p className="font-ui text-[9.5px] uppercase tracking-[0.26em] text-[#C5A16B]">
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
                transition={{ duration: 0.7 }}
                className="flex flex-col items-center text-center gap-2 sm:gap-2.5 px-2"
              >
                <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#E7C98D]/90">
                  A Little Letter of Appreciation
                </p>
                <h1 className="font-editorial-quote italic text-2xl sm:text-3xl text-[#F6EFDF] leading-tight">
                  For Sharfa Ma&apos;am
                </h1>
                <p className="font-ui text-[10px] uppercase tracking-[0.26em] text-[#F6EFDF]/58 -mt-0.5">
                  A New Beginning — 2027
                </p>
                <button
                  type="button"
                  onClick={handleBeginReading}
                  className="btn-foil mt-1.5 min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full px-8 sm:px-10 py-3.5 font-ui text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] cursor-pointer touch-manipulation"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Begin Reading</span>
                </button>
              </motion.div>
            </main>

            <div className="h-1 sm:h-2" />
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
              onBackToCover={handleBackToCover}
              onReplayIntro={() => setStage("fireworks")}
              onPageTurn={handlePageTurn}
              onFinishBook={handleFinishBook}
              muted={muted}
              musicEnabled={musicEnabled}
              sfxEnabled={sfxEnabled}
              fireworksEnabled={fireworksEnabled}
              volume={volume}
              onToggleMute={handleToggleMute}
              onToggleMusic={handleToggleMusic}
              onToggleSfx={handleToggleSfx}
              onToggleFireworks={handleToggleFireworks}
              onVolumeChange={handleVolumeChange}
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
