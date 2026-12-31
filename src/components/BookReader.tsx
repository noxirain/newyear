"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  BookMarked,
  List,
} from "lucide-react";
import { BOOK_PAGES, QuoteBlock } from "@/config/bookPages";
import { AudioControls } from "./AudioControls";

interface BookReaderProps {
  onBackToCover: () => void;
  onReplayIntro: () => void;
  onPageTurn: (isNewChapter: boolean) => void;
  onFinishBook: () => void;
  muted: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  fireworksEnabled: boolean;
  volume: number;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onToggleFireworks: () => void;
  onVolumeChange: (vol: number) => void;
}

type PhysicalPage =
  | { kind: "cover" }
  | { kind: "back-cover" }
  | {
      kind: "stanzas";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      quote?: QuoteBlock;
      stanzas: string[][];
      pageNum: string;
    }
  | {
      kind: "lessons";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      quote?: QuoteBlock;
      introStanzas?: string[][];
      lessons: { number: string; heading: string; lines: string[] }[];
      outroStanzas?: string[][];
      pageNum: string;
    }
  | {
      kind: "duas-slice";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      quote?: QuoteBlock;
      introStanza?: string[];
      duas: string[][];
      pageNum: string;
    }
  | {
      kind: "months-slice";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      wishes: { month: string; wish: string }[];
      pageNum: string;
    }
  | {
      kind: "open-when-slice";
      chapterNumber: number;
      chapterTitle: string;
      isChapterStart?: boolean;
      cards: { prompt: string; message: string }[];
      pageNum: string;
    };

function buildPhysicalPages(): PhysicalPage[] {
  const result: PhysicalPage[] = [{ kind: "cover" }];
  let contentCounter = 1;
  const nextNum = () => String(contentCounter++).padStart(2, "0");

  for (const page of BOOK_PAGES) {
    if (page.kind === "stanzas") {
      result.push({
        kind: "stanzas",
        chapterNumber: page.chapterNumber,
        chapterTitle: page.chapterTitle,
        isChapterStart: page.isChapterStart,
        quote: page.quote,
        stanzas: page.stanzas,
        pageNum: nextNum(),
      });
    } else if (page.kind === "lessons") {
      result.push({
        kind: "lessons",
        chapterNumber: page.chapterNumber,
        chapterTitle: page.chapterTitle,
        isChapterStart: page.isChapterStart,
        quote: page.quote,
        introStanzas: page.introStanzas,
        lessons: page.lessons,
        outroStanzas: page.outroStanzas,
        pageNum: nextNum(),
      });
    } else if (page.kind === "duas") {
      // Split 23 duas across physical pages so each dua glows softly & stays easy to read
      const chunkSize = 4;
      for (let i = 0; i < page.duas.length; i += chunkSize) {
        result.push({
          kind: "duas-slice",
          chapterNumber: page.chapterNumber,
          chapterTitle: page.chapterTitle,
          isChapterStart: i === 0,
          quote: i === 0 ? page.quote : undefined,
          introStanza: i === 0 ? page.introStanza : undefined,
          duas: page.duas.slice(i, i + chunkSize),
          pageNum: nextNum(),
        });
      }
    } else if (page.kind === "months") {
      // Split Jan-Dec into two clean physical pages (6 months each)
      result.push({
        kind: "months-slice",
        chapterNumber: page.chapterNumber,
        chapterTitle: page.chapterTitle,
        isChapterStart: true,
        wishes: page.wishes.slice(0, 6),
        pageNum: nextNum(),
      });
      result.push({
        kind: "months-slice",
        chapterNumber: page.chapterNumber,
        chapterTitle: page.chapterTitle,
        wishes: page.wishes.slice(6, 12),
        pageNum: nextNum(),
      });
    } else if (page.kind === "open-when") {
      // Split 16 cards across 4 serene physical pages (4 cards each)
      const chunkSize = 4;
      for (let i = 0; i < page.cards.length; i += chunkSize) {
        result.push({
          kind: "open-when-slice",
          chapterNumber: page.chapterNumber,
          chapterTitle: page.chapterTitle,
          isChapterStart: i === 0,
          cards: page.cards.slice(i, i + chunkSize),
          pageNum: nextNum(),
        });
      }
    }
  }

  result.push({ kind: "back-cover" });
  return result;
}

function renderQuote(quote: QuoteBlock) {
  return (
    <figure className="my-2.5 pl-3 border-l-2 border-[#C5A16B]">
      <blockquote className="font-editorial-quote italic text-[16px] sm:text-[17.5px] leading-[1.35] text-[#123B30] whitespace-pre-line">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="mt-1 font-ui text-[10px] tracking-wide text-[#6A5A42]">
        — {quote.source}
      </figcaption>
    </figure>
  );
}

function renderPhysicalPage(page: PhysicalPage, idx: number) {
  const isLeft = idx % 2 === 0;

  if (page.kind === "cover") {
    return (
      <div className="w-full h-full leather-cover p-5 sm:p-8 flex flex-col items-center justify-between text-center border border-[#C5A16B]/60 select-none">
        <div className="w-full h-full border border-[#C5A16B]/55 p-4 sm:p-6 flex flex-col items-center justify-between relative">
          <div className="pointer-events-none absolute inset-2 border border-[#C5A16B]/25" />
          <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#E7C98D]">
            · 2027 ·
          </p>
          <div className="space-y-2.5 sm:space-y-3">
            <h2 className="font-heading text-[1.75rem] sm:text-4xl font-normal foil-gold leading-[1.15]">
              A Little Letter
              <span className="block italic mt-1">of Appreciation</span>
            </h2>
            <div className="gold-rule-cover w-16 sm:w-20 mx-auto my-2" />
            <p className="font-editorial-quote italic text-lg sm:text-2xl text-[#F6EFDF]">
              For Sharfa Ma&apos;am
            </p>
            <p className="font-ui text-[9.5px] sm:text-[10px] uppercase tracking-[0.24em] text-[#C5A16B]/85 pt-1">
              A New Beginning — 2027
            </p>
          </div>
          <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#E7C98D]">
            Written by Aryan
          </p>
        </div>
      </div>
    );
  }

  if (page.kind === "back-cover") {
    return (
      <div className="w-full h-full leather-cover p-7 flex flex-col items-center justify-center text-center border border-[#C5A16B]/50 select-none">
        <div className="w-full h-full border border-[#C5A16B]/38 flex flex-col items-center justify-center gap-4 p-6">
          <p className="font-heading text-4xl sm:text-5xl tracking-[0.2em] foil-gold">
            2027
          </p>
          <div className="gold-rule-cover w-16" />
          <p className="font-editorial-quote italic text-lg text-[#F6EFDF]/85">
            With respect and duas, Aryan
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full ivory-page ${
        isLeft ? "page-shadow-left" : "page-shadow-right"
      } px-4 pt-4 pb-3 sm:px-8 sm:pt-7 sm:pb-5 flex flex-col justify-between overflow-hidden`}
    >
      {/* Subtle ornamental frame & corners */}
      <div className="absolute inset-2.5 sm:inset-3 border border-[#C5A16B]/22 pointer-events-none" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 w-3 h-3 border-t border-l border-[#C5A16B]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-3 h-3 border-t border-r border-[#C5A16B]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 w-3 h-3 border-b border-l border-[#C5A16B]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 w-3 h-3 border-b border-r border-[#C5A16B]/60"
      />

      <div className="relative z-10 flex-1 flex flex-col justify-between min-h-0">
        <div className="flex-1 min-h-0 page-scroll pr-1">
          <p className="font-ui text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#91683C] mb-0.5">
            Chapter {page.chapterNumber}
          </p>
          <h3 className="font-heading text-[1.35rem] sm:text-[1.68rem] font-semibold leading-[1.14] text-[#123B30] mb-1.5">
            {page.chapterTitle}
          </h3>
          <div className="w-10 sm:w-12 h-[1px] bg-[#C5A16B] mb-2.5 sm:mb-3" />

          {page.kind === "stanzas" && (
            <div className="space-y-3 text-[13.6px] sm:text-[14.6px] leading-[1.58] text-[#25231F]">
              {page.quote && renderQuote(page.quote)}
              {page.stanzas.map((stanza, i) => (
                <div key={i} className="space-y-0.5">
                  {stanza.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
          )}

          {page.kind === "lessons" && (
            <div className="space-y-2.5 text-[13px] sm:text-[14px] leading-[1.52] text-[#25231F]">
              {page.quote && renderQuote(page.quote)}
              {page.introStanzas?.map((stanza, i) => (
                <div key={i} className="space-y-0.5">
                  {stanza.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              ))}
              <div className="space-y-2.5 pt-1">
                {page.lessons.map((lesson) => (
                  <div
                    key={lesson.number}
                    className="pl-3 border-l-2 border-[#C5A16B]/75"
                  >
                    <p className="font-semibold text-[#123B30] leading-snug">
                      {lesson.number}. {lesson.heading}
                    </p>
                    {lesson.lines.map((line, i) => (
                      <p key={i} className="text-[#25231F]/90">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
              {page.outroStanzas?.map((stanza, i) => (
                <div key={i} className="pt-2 space-y-0.5 font-editorial-quote italic text-[16px] text-[#123B30]">
                  {stanza.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
          )}

          {page.kind === "duas-slice" && (
            <div className="space-y-2.5 text-[13.5px] sm:text-[14.2px] leading-[1.56] text-[#25231F]">
              {page.quote && renderQuote(page.quote)}
              {page.introStanza && (
                <div className="space-y-0.5 mb-1">
                  {page.introStanza.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
              {page.duas.map((dua, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[#FBF6EA] border border-[#C5A16B]/40 p-2.5 sm:p-3 dua-glow font-editorial-quote italic text-[15.2px] sm:text-[16.4px] leading-[1.42] text-[#123B30]"
                >
                  {dua.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
          )}

          {page.kind === "months-slice" && (
            <div className="space-y-2.5 pt-1">
              {page.wishes.map((w) => (
                <div
                  key={w.month}
                  className="rounded-xl bg-[#FBF6EA]/90 border border-[#C5A16B]/35 px-3 py-2"
                >
                  <p className="font-ui text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#91683C]">
                    {w.month}
                  </p>
                  <p className="text-[13.5px] sm:text-[14.2px] leading-[1.46] text-[#123B30]">
                    {w.wish}
                  </p>
                </div>
              ))}
            </div>
          )}

          {page.kind === "open-when-slice" && (
            <div className="space-y-2.5 pt-1">
              {page.cards.map((card) => (
                <div
                  key={card.prompt}
                  className="rounded-xl bg-[#FBF6EA] border border-[#C5A16B]/40 p-2.5 sm:p-3"
                >
                  <p className="font-heading text-[16px] sm:text-[17px] font-semibold text-[#123B30] leading-tight mb-0.5">
                    {card.prompt}:
                  </p>
                  <p className="text-[13px] sm:text-[13.6px] leading-[1.48] text-[#25231F]">
                    {card.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Clean page numeral */}
        <div className="pt-1.5 shrink-0 flex items-center justify-center gap-2.5">
          <span className="h-[1px] w-8 bg-[#C5A16B]/45" />
          <span className="font-heading italic text-[11px] sm:text-xs tracking-[0.24em] text-[#91683C]">
            {page.pageNum}
          </span>
          <span className="h-[1px] w-8 bg-[#C5A16B]/45" />
        </div>
      </div>
    </div>
  );
}

export function BookReader({
  onBackToCover,
  onReplayIntro,
  onPageTurn,
  onFinishBook,
  muted,
  musicEnabled,
  sfxEnabled,
  fireworksEnabled,
  volume,
  onToggleMute,
  onToggleMusic,
  onToggleSfx,
  onToggleFireworks,
  onVolumeChange,
}: BookReaderProps) {
  const physicalPages = useMemo(() => buildPhysicalPages(), []);
  const chapterIndex = useMemo(() => {
    const list: { chapterNumber: number; title: string; pageIdx: number }[] = [];
    physicalPages.forEach((p, idx) => {
      if ("isChapterStart" in p && p.isChapterStart) {
        list.push({
          chapterNumber: p.chapterNumber,
          title: p.chapterTitle,
          pageIdx: idx,
        });
      }
    });
    return list;
  }, [physicalPages]);

  const mountRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const currentPageRef = useRef(0);
  const hasAutoOpenedRef = useRef(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : true
  );
  const totalPages = physicalPages.length;

  useEffect(() => {
    const onResize = () => {
      setIsMobileLayout(window.innerWidth < 768);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    const source = sourceRef.current;
    if (!mount || !source) return;

    mount.innerHTML = "";
    const host = document.createElement("div");
    host.className = "mx-auto";

    const originalNodes = source.querySelectorAll<HTMLElement>(".book-page-node");
    if (originalNodes.length === 0) return;

    originalNodes.forEach((node) => {
      host.appendChild(node.cloneNode(true));
    });
    mount.appendChild(host);

    const isMobile = isMobileLayout;
    const availW = Math.max(258, window.innerWidth - (isMobile ? 20 : 80));
    const availH = Math.max(410, window.innerHeight - (isMobile ? 148 : 150));
    const pageW = isMobile
      ? Math.min(availW, 420)
      : Math.min(Math.floor(availW / 2), 450);
    const pageH = isMobile
      ? Math.min(availH, 640)
      : Math.min(availH, 610);

    const pageFlip = new PageFlip(host, {
      width: pageW,
      height: pageH,
      size: "stretch",
      minWidth: isMobile ? 250 : 290,
      maxWidth: 480,
      minHeight: isMobile ? 390 : 440,
      maxHeight: isMobile ? 660 : 640,
      maxShadowOpacity: 0.48,
      showCover: true,
      mobileScrollSupport: true,
      usePortrait: isMobile,
      drawShadow: true,
      flippingTime: isMobile ? 620 : 820,
      useMouseEvents: true,
      swipeDistance: isMobile ? 16 : 20,
      showPageCorners: true,
    });

    const clonedNodes = host.querySelectorAll<HTMLElement>(".book-page-node");
    pageFlip.loadFromHTML(clonedNodes as unknown as NodeListOf<HTMLElement>);

    const openTimer = window.setTimeout(
      () => {
        try {
          if (!hasAutoOpenedRef.current) {
            hasAutoOpenedRef.current = true;
            pageFlip.flip(1);
          } else if (currentPageRef.current > 0) {
            pageFlip.turnToPage(currentPageRef.current);
          }
        } catch {
          // safe fallback
        }
      },
      hasAutoOpenedRef.current ? 80 : 320
    );

    let finishTimer: number | null = null;
    pageFlip.on("flip", (e: { data: number }) => {
      const prev = physicalPages[currentPageRef.current];
      const next = physicalPages[e.data];
      const prevCh = prev && "chapterNumber" in prev ? prev.chapterNumber : -1;
      const nextCh = next && "chapterNumber" in next ? next.chapterNumber : -1;
      currentPageRef.current = e.data;
      setCurrentPage(e.data);
      onPageTurn(nextCh !== -1 && nextCh !== prevCh);

      if (e.data >= physicalPages.length - 1) {
        if (finishTimer !== null) window.clearTimeout(finishTimer);
        finishTimer = window.setTimeout(() => {
          onFinishBook();
        }, 1250);
      }
    });

    flipRef.current = pageFlip;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") pageFlip.flipNext();
      if (e.key === "ArrowLeft") pageFlip.flipPrev();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(openTimer);
      if (finishTimer !== null) window.clearTimeout(finishTimer);
      window.removeEventListener("keydown", onKeyDown);
      try {
        pageFlip.destroy();
      } catch {
        // already destroyed
      }
      if (mount) mount.innerHTML = "";
      flipRef.current = null;
    };
  }, [isMobileLayout, physicalPages, onPageTurn, onFinishBook]);

  const handleJumpToPage = (idx: number) => {
    setChaptersOpen(false);
    try {
      flipRef.current?.flip(idx);
    } catch {
      flipRef.current?.turnToPage(idx);
    }
  };

  const active = physicalPages[currentPage];
  const activeLabel =
    active && "chapterNumber" in active
      ? `Chapter ${active.chapterNumber} · ${active.chapterTitle}`
      : "For Sharfa Ma'am · 2027";

  return (
    <section
      aria-label="Interactive New Year 2027 Book"
      className="relative min-h-dvh w-full stage-emerald flex flex-col justify-between px-2.5 sm:px-6 safe-pt safe-pb safe-pl safe-pr overflow-x-clip"
    >
      {/* Top control bar */}
      <header className="relative z-30 w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-1 sm:py-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onBackToCover}
            aria-label="Back to 3D Cover"
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 sm:px-3.5 rounded-full border border-[#C5A16B]/35 bg-[#071D19]/80 text-[#F6EFDF] hover:border-[#E7C98D] hover:text-[#E7C98D] transition-colors font-ui text-[10.5px] uppercase tracking-[0.16em] cursor-pointer touch-manipulation"
          >
            <BookMarked className="w-4 h-4" />
            <span className="hidden sm:inline">Cover</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setChaptersOpen((v) => !v)}
              aria-label="Chapters list"
              aria-expanded={chaptersOpen}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 sm:px-3 rounded-full border transition-colors font-ui text-[10.5px] uppercase tracking-[0.16em] cursor-pointer touch-manipulation ${
                chaptersOpen
                  ? "border-[#E7C98D] bg-[#123B30] text-[#E7C98D]"
                  : "border-[#C5A16B]/35 bg-[#071D19]/80 text-[#F6EFDF]/90 hover:border-[#C5A16B] hover:text-[#E7C98D]"
              }`}
            >
              <List className="w-4 h-4" />
              <span className="hidden md:inline">Chapters</span>
            </button>

            {chaptersOpen && (
              <div
                role="menu"
                aria-label="Jump to chapter"
                className="fixed sm:absolute left-3 right-3 sm:left-0 sm:right-auto top-14 sm:top-12 z-50 sm:w-72 max-h-[62dvh] overflow-y-auto page-scroll rounded-2xl border border-[#C5A16B]/40 bg-[#071D19]/98 backdrop-blur-xl p-2 shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
              >
                <p className="px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.24em] text-[#C5A16B]">
                  All Chapters
                </p>
                {chapterIndex.map((ch) => (
                  <button
                    key={ch.chapterNumber}
                    type="button"
                    onClick={() => handleJumpToPage(ch.pageIdx)}
                    className={`w-full text-left px-3 py-2 rounded-xl font-ui text-[12.5px] transition-colors cursor-pointer flex items-center gap-2 ${
                      active &&
                      "chapterNumber" in active &&
                      active.chapterNumber === ch.chapterNumber
                        ? "bg-[#123B30] text-[#E7C98D]"
                        : "text-[#F6EFDF]/85 hover:bg-[#123B30]/60 hover:text-[#E7C98D]"
                    }`}
                  >
                    <span className="text-[11px] tabular-nums text-[#C5A16B] w-5 shrink-0">
                      {ch.chapterNumber}.
                    </span>
                    <span className="truncate">{ch.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <span className="font-heading italic text-[14px] sm:text-lg text-[#E7C98D] tracking-wide truncate px-1">
          {activeLabel}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <AudioControls
            muted={muted}
            musicEnabled={musicEnabled}
            sfxEnabled={sfxEnabled}
            fireworksEnabled={fireworksEnabled}
            volume={volume}
            onToggleMute={onToggleMute}
            onToggleMusic={onToggleMusic}
            onToggleSfx={onToggleSfx}
            onToggleFireworks={onToggleFireworks}
            onVolumeChange={onVolumeChange}
          />
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay intro"
            aria-label="Replay intro"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C5A16B]/30 bg-[#071D19]/80 text-[#F6EFDF]/80 hover:text-[#E7C98D] hover:border-[#C5A16B] transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Center physical page-flipping book */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center py-1.5 sm:py-4 min-h-0">
        {/* Burgundy silk ribbon bookmark at spine top */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 w-3 h-7 rounded-b-[2px] ribbon-bookmark z-20 opacity-85"
        />
        <div className="relative w-full max-w-[940px] mx-auto flex items-center justify-center drop-shadow-[0_38px_72px_rgba(0,0,0,0.74)]">
          {/* Untouched React source templates */}
          <div ref={sourceRef} className="hidden" aria-hidden="true">
            {physicalPages.map((page, idx) => (
              <div
                key={idx}
                className="book-page-node overflow-hidden rounded-[2px]"
                style={
                  page.kind === "cover" || page.kind === "back-cover"
                    ? { backgroundColor: "#0d2e25", color: "#f6efdf" }
                    : { backgroundColor: "#f6efdf", color: "#25231f" }
                }
                data-density={
                  page.kind === "cover" || page.kind === "back-cover"
                    ? "hard"
                    : "soft"
                }
              >
                {renderPhysicalPage(page, idx)}
              </div>
            ))}
          </div>
          {/* Dedicated host where StPageFlip mounts cloned pages safely */}
          <div ref={mountRef} className="w-full flex items-center justify-center" />
        </div>
      </main>

      {/* Bottom tactile navigation strip */}
      <footer className="relative z-20 w-full max-w-md mx-auto flex items-center justify-between gap-2.5 sm:gap-3 pt-1 pb-1">
        <button
          type="button"
          onClick={() => flipRef.current?.flipPrev()}
          disabled={currentPage <= 0}
          aria-label="Previous page"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[98px] rounded-full border border-[#C5A16B]/45 bg-[#071D19]/85 px-4 py-2 font-ui text-[11px] uppercase tracking-[0.18em] text-[#F6EFDF] hover:bg-[#123B30] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#E7C98D]/90 tabular-nums shrink-0">
          {Math.min(currentPage + 1, totalPages)} / {totalPages}
        </span>

        <button
          type="button"
          onClick={() => flipRef.current?.flipNext()}
          disabled={currentPage >= totalPages - 1}
          aria-label="Next page"
          className="btn-foil inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[98px] rounded-full px-5 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.18em] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer touch-manipulation"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </section>
  );
}
