"use client";

import React, { useEffect, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import { ChevronLeft, ChevronRight, RotateCcw, BookMarked } from "lucide-react";
import { BOOK_PAGES, BookPageData } from "@/config/bookPages";
import { AudioControls } from "./AudioControls";

interface BookReaderProps {
  onBackToCover: () => void;
  onReplayIntro: () => void;
  onPageTurn: () => void;
  onFinishBook: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

function renderPageInner(page: BookPageData, idx: number) {
  const isLeft = idx % 2 === 0;

  if (page.kind === "cover") {
    return (
      <div className="w-full h-full leather-cover p-5 sm:p-9 flex flex-col items-center justify-between text-center border border-[#C6A46A]/55 select-none">
        <div className="w-full h-full border border-[#C6A46A]/55 p-4 sm:p-7 flex flex-col items-center justify-between relative">
          <div className="pointer-events-none absolute inset-2 border border-[#C6A46A]/25" />
          <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C6A46A]">
            · {page.year} ·
          </p>
          <div className="space-y-2.5 sm:space-y-3">
            <h2 className="font-heading text-[1.75rem] sm:text-4xl font-normal foil-gold leading-[1.15] whitespace-pre-line">
              {page.title}
            </h2>
            <div className="gold-rule-cover w-16 sm:w-20 mx-auto my-2 sm:my-3" />
            <p className="font-editorial-quote italic text-lg sm:text-2xl text-[#F5EBD7]">
              {page.recipient}
            </p>
            <p className="font-ui text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-[#C6A46A]/80 pt-1">
              {page.subtitle}
            </p>
          </div>
          <p className="font-ui text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#C6A46A]">
            {page.author}
          </p>
        </div>
      </div>
    );
  }

  if (page.kind === "back-cover") {
    return (
      <div className="w-full h-full leather-cover p-8 flex flex-col items-center justify-center text-center border border-[#C6A46A]/45 select-none">
        <div className="w-full h-full border border-[#C6A46A]/35 flex flex-col items-center justify-center gap-4 p-6">
          <p className="font-heading text-4xl tracking-[0.2em] foil-gold">
            {page.year}
          </p>
          <div className="gold-rule-cover w-16" />
          <p className="font-editorial-quote italic text-lg text-[#F5EBD7]/80">
            {page.note}
          </p>
        </div>
      </div>
    );
  }

  if (page.kind === "closing") {
    return (
      <div
        className={`relative w-full h-full ivory-page ${
          isLeft ? "page-shadow-left" : "page-shadow-right"
        } p-6 sm:p-10 flex flex-col items-center justify-center text-center`}
      >
        <div className="absolute inset-3 sm:inset-4 border border-[#91683C]/25 pointer-events-none" />
        <p className="font-heading text-[2.75rem] sm:text-6xl font-normal tracking-[0.18em] text-[#10352C] mb-4 sm:mb-5">
          {page.year}
        </p>
        <div className="space-y-1 sm:space-y-1.5 mb-5 sm:mb-6">
          {page.lines.map((l) => (
            <p
              key={l}
              className="font-editorial-quote italic text-lg sm:text-2xl text-[#91683C]"
            >
              {l}
            </p>
          ))}
        </div>
        <div className="gold-rule-paper w-16 sm:w-20 my-4 sm:my-5" />
        <h3 className="font-heading text-[1.45rem] sm:text-3xl font-semibold text-[#10352C]">
          {page.headline}
        </h3>
        <p className="font-ui text-[10px] uppercase tracking-[0.24em] text-[#55615C] mt-2.5 sm:mt-3">
          {page.subline}
        </p>
      </div>
    );
  }

  if (page.kind === "epigraph") {
    return (
      <div
        className={`relative w-full h-full ivory-page ${
          isLeft ? "page-shadow-left" : "page-shadow-right"
        } p-6 sm:p-12 flex flex-col items-center justify-center text-center`}
      >
        <div className="absolute inset-3 sm:inset-4 border border-[#91683C]/22 pointer-events-none" />
        <p className="font-editorial-quote italic text-[1.35rem] sm:text-[1.7rem] leading-[1.44] text-[#10352C] max-w-[260px] sm:max-w-[270px]">
          &ldquo;{page.quote}&rdquo;
        </p>
        <div className="gold-rule-paper w-16 my-5 sm:my-7" />
        <p className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#91683C]">
          {page.caption}
        </p>
      </div>
    );
  }

  if (page.kind === "dedication") {
    return (
      <div
        className={`relative w-full h-full ivory-page ${
          isLeft ? "page-shadow-left" : "page-shadow-right"
        } p-6 sm:p-11 flex flex-col items-center justify-center text-center`}
      >
        <div className="absolute inset-3 sm:inset-4 border border-[#91683C]/22 pointer-events-none" />
        <p className="font-ui text-[10px] uppercase tracking-[0.28em] text-[#91683C] mb-5 sm:mb-7">
          {page.eyebrow}
        </p>
        <div className="space-y-3 sm:space-y-4 max-w-[260px] text-[13.5px] sm:text-[15px] leading-[1.68] sm:leading-[1.78] text-[#1A2B26]">
          {page.lines.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
        <div className="gold-rule-paper w-16 my-5 sm:my-7" />
        <p className="font-heading italic text-2xl text-[#10352C]">
          {page.signature}
        </p>
      </div>
    );
  }

  // Standard content pages
  return (
    <div
      className={`relative w-full h-full ivory-page ${
        isLeft ? "page-shadow-left" : "page-shadow-right"
      } px-4 pt-4 pb-3 sm:px-9 sm:pt-8 sm:pb-6 flex flex-col justify-between overflow-hidden`}
    >
      <div className="absolute inset-2.5 sm:inset-3 border border-[#91683C]/16 pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col justify-between min-h-0">
        <div className="flex-1 min-h-0 page-scroll pr-1">
          {"chapterNumber" in page && page.chapterNumber && (
            <p className="font-ui text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#91683C] mb-1">
              {page.chapterNumber}
            </p>
          )}

          {"title" in page && page.title && (
            <>
              <h3 className="font-heading text-[1.35rem] sm:text-[1.78rem] font-semibold leading-[1.13] text-[#10352C] mb-2">
                {page.title}
              </h3>
              <div className="w-10 sm:w-12 h-[1px] bg-[#C6A46A] mb-2.5 sm:mb-4" />
            </>
          )}

          {page.kind === "chapter" && (
            <div className="space-y-2.5 sm:space-y-3.5 text-[12.8px] sm:text-[14.5px] leading-[1.56] sm:leading-[1.65] text-[#1A2B26]">
              {page.quote && (
                <blockquote className="pl-3 border-l-2 border-[#C6A46A] font-editorial-quote italic text-[15.5px] sm:text-[18.5px] leading-[1.3] sm:leading-[1.34] text-[#10352C] mb-2 sm:mb-3">
                  &ldquo;{page.quote}&rdquo;
                </blockquote>
              )}
              {page.paragraphs.map((p, i) => (
                <p key={i} className={page.dropCap && i === 0 ? "drop-cap" : ""}>
                  {p}
                </p>
              ))}
              {page.tags && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {page.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#91683C]/40 px-2 py-0.5 text-[9px] sm:text-[9.5px] font-ui uppercase tracking-wider text-[#10352C] bg-[#EFE3CB]/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {page.closingNote && (
                <p className="pt-2 sm:pt-3 mt-2.5 sm:mt-4 font-editorial-quote italic text-[14.2px] sm:text-[16.2px] leading-[1.36] sm:leading-[1.4] text-[#91683C] border-t border-[#91683C]/22">
                  {page.closingNote}
                </p>
              )}
            </div>
          )}

          {page.kind === "pillars" && (
            <div className="space-y-2.5 sm:space-y-3.5 pt-0.5">
              {page.items.map((item) => (
                <div
                  key={item.label}
                  className="border-l-2 border-[#C6A46A] pl-3 py-0.5 sm:pl-3.5 sm:py-1"
                >
                  <p className="font-ui text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#91683C] mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-[12.5px] sm:text-[14px] leading-[1.5] sm:leading-[1.56] text-[#1A2B26]">
                    {item.detail}
                  </p>
                </div>
              ))}
              {page.footerNote && (
                <p className="pt-2.5 sm:pt-3 mt-2.5 sm:mt-4 font-editorial-quote italic text-[14.2px] sm:text-[15.5px] leading-snug text-[#10352C] border-t border-[#91683C]/22">
                  {page.footerNote}
                </p>
              )}
            </div>
          )}

          {page.kind === "wishes" && (
            <div className="space-y-2.5 sm:space-y-3.5 pt-0.5">
              {page.wishes.map((w) => (
                <div key={w.number} className="flex items-start gap-2 sm:gap-2.5">
                  <span className="font-heading italic text-[15px] sm:text-base text-[#91683C] shrink-0 leading-tight mt-0.5">
                    {w.number}
                  </span>
                  <div>
                    <p className="font-heading text-[15.5px] sm:text-[17px] font-semibold text-[#10352C] leading-tight mb-0.5">
                      {w.title}
                    </p>
                    <p className="text-[12.2px] sm:text-[13.8px] leading-[1.45] sm:leading-[1.52] text-[#2B3B35]">
                      {w.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {page.kind === "reminders" && (
            <div className="space-y-2.5 sm:space-y-3 text-[12.6px] sm:text-[14.2px] text-[#1A2B26]">
              {page.intro && (
                <p className="font-editorial-quote italic text-[15.5px] sm:text-[17.5px] leading-snug text-[#10352C] mb-2">
                  {page.intro}
                </p>
              )}
              <ul className="space-y-2 sm:space-y-3">
                {page.items.map((item, i) => (
                  <li key={item} className="flex items-start gap-2 sm:gap-2.5">
                    <span className="font-ui text-[9.5px] sm:text-[10px] font-semibold text-[#91683C] mt-0.5 tabular-nums">
                      0{i + 1}
                    </span>
                    <span className="leading-[1.48] sm:leading-[1.56]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {page.kind === "letter" && (
            <div className="space-y-2.5 sm:space-y-3.5 text-[12.8px] sm:text-[14.5px] leading-[1.54] sm:leading-[1.64] text-[#1A2B26]">
              {page.salutation && (
                <p className="font-heading italic text-[1.4rem] sm:text-[1.7rem] text-[#10352C] mb-0.5">
                  {page.salutation}
                </p>
              )}
              {page.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {page.boldLine && (
                <p className="font-heading text-[1.35rem] sm:text-2xl font-semibold text-[#10352C] pt-1.5">
                  {page.boldLine}
                </p>
              )}
              {page.author && (
                <div className="pt-2 border-t border-[#91683C]/28">
                  <p className="text-[12px] sm:text-[12.5px] text-[#55615C]">{page.signOff}</p>
                  <p className="font-heading italic text-[1.65rem] sm:text-3xl text-[#10352C] leading-tight">
                    {page.author}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Clean subtle page numeral anchored at bottom */}
        <div className="pt-1.5 sm:pt-2 shrink-0 flex items-center justify-center gap-2.5 sm:gap-3">
          <span className="h-[1px] w-8 sm:w-10 bg-[#C6A46A]/45" />
          <span className="font-heading italic text-[11px] sm:text-xs tracking-[0.26em] text-[#91683C]">
            {page.pageNumber}
          </span>
          <span className="h-[1px] w-8 sm:w-10 bg-[#C6A46A]/45" />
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
  onToggleMute,
}: BookReaderProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<PageFlip | null>(null);
  const currentPageRef = useRef(0);
  const hasAutoOpenedRef = useRef(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : true
  );
  const totalPages = BOOK_PAGES.length;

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

    // Create a fresh DOM host so React's own nodes are never mutated by page-flip
    // (fixes React 19 Strict Mode double-mount cleanly)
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
    const availW = Math.max(252, window.innerWidth - (isMobile ? 20 : 80));
    const availH = Math.max(380, window.innerHeight - (isMobile ? 148 : 150));
    const pageW = isMobile
      ? Math.min(availW, 420)
      : Math.min(Math.floor(availW / 2), 430);
    const pageH = isMobile
      ? Math.min(availH, 640)
      : Math.min(availH, 590);

    const pageFlip = new PageFlip(host, {
      width: pageW,
      height: pageH,
      size: "stretch",
      minWidth: isMobile ? 250 : 280,
      maxWidth: 460,
      minHeight: isMobile ? 380 : 420,
      maxHeight: isMobile ? 660 : 620,
      maxShadowOpacity: 0.45,
      showCover: true,
      mobileScrollSupport: true,
      usePortrait: isMobile,
      drawShadow: true,
      flippingTime: isMobile ? 600 : 820,
      useMouseEvents: true,
      swipeDistance: isMobile ? 14 : 18,
      showPageCorners: true,
    });

    const clonedNodes = host.querySelectorAll<HTMLElement>(".book-page-node");
    pageFlip.loadFromHTML(clonedNodes as unknown as NodeListOf<HTMLElement>);

    // Restore page after resize/orientation change, or auto-open on first mount
    const openTimer = window.setTimeout(() => {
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
    }, hasAutoOpenedRef.current ? 80 : 350);

    let finishTimer: number | null = null;
    pageFlip.on("flip", (e: { data: number }) => {
      currentPageRef.current = e.data;
      setCurrentPage(e.data);
      onPageTurn();
      if (e.data >= BOOK_PAGES.length - 1) {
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
  }, [isMobileLayout, onPageTurn, onFinishBook]);

  const handlePrev = () => {
    flipRef.current?.flipPrev();
  };

  const handleNext = () => {
    flipRef.current?.flipNext();
  };

  return (
    <section
      aria-label="Interactive New Year 2027 Book"
      className="relative min-h-dvh w-full stage-emerald flex flex-col justify-between px-2.5 sm:px-6 safe-pt safe-pb safe-pl safe-pr overflow-hidden"
    >
      {/* Top minimal control bar */}
      <header className="relative z-30 w-full max-w-5xl mx-auto flex items-center justify-between gap-2 py-1 sm:py-2">
        <button
          type="button"
          onClick={onBackToCover}
          aria-label="Back to 3D Cover"
          className="inline-flex items-center justify-center gap-2 min-h-[40px] min-w-[40px] px-2.5 sm:px-3.5 rounded-full border border-[#C6A46A]/35 bg-[#071D19]/75 text-[#F5EBD7] hover:border-[#C6A46A] hover:text-[#C6A46A] transition-colors font-ui text-[11px] uppercase tracking-[0.16em] cursor-pointer touch-manipulation shrink-0"
        >
          <BookMarked className="w-4 h-4" />
          <span className="hidden sm:inline">3D Cover</span>
        </button>

        <span className="font-heading italic text-[15px] sm:text-lg text-[#C6A46A] tracking-wide truncate px-1">
          <span className="hidden sm:inline">For Sharfa Ma&apos;am · </span>2027
        </span>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <AudioControls muted={muted} onToggleMute={onToggleMute} />
          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay fireworks intro"
            aria-label="Replay intro"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C6A46A]/30 bg-[#071D19]/75 text-[#F5EBD7]/80 hover:text-[#C6A46A] hover:border-[#C6A46A] transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Center physical page-turning book */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center py-1.5 sm:py-5 min-h-0">
        <div className="relative w-full max-w-[900px] mx-auto flex items-center justify-center drop-shadow-[0_38px_72px_rgba(0,0,0,0.72)] touch-pan-y">
          {/* Untouched React-owned page source templates */}
          <div ref={sourceRef} className="hidden" aria-hidden="true">
            {BOOK_PAGES.map((page, idx) => (
              <div
                key={idx}
                className="book-page-node overflow-hidden rounded-[2px]"
                style={
                  page.kind === "cover" || page.kind === "back-cover"
                    ? { backgroundColor: "#0e2f27", color: "#f5ebd7" }
                    : { backgroundColor: "#f6eedc", color: "#162621" }
                }
                data-density={
                  page.kind === "cover" || page.kind === "back-cover"
                    ? "hard"
                    : "soft"
                }
              >
                {renderPageInner(page, idx)}
              </div>
            ))}
          </div>
          {/* Dedicated host where PageFlip mounts cloned pages safely */}
          <div ref={mountRef} className="w-full flex items-center justify-center" />
        </div>
      </main>

      {/* Bottom tactile navigation strip */}
      <footer className="relative z-20 w-full max-w-md mx-auto flex items-center justify-between gap-2.5 sm:gap-3 pt-1 pb-0.5 sm:pb-1">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentPage <= 0}
          aria-label="Previous page"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[96px] sm:min-w-[104px] rounded-full border border-[#C6A46A]/40 bg-[#071D19]/80 px-4 py-2 font-ui text-[11px] uppercase tracking-[0.18em] text-[#F5EBD7] hover:bg-[#10352C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </button>

        <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#C6A46A]/90 tabular-nums shrink-0">
          {Math.min(currentPage + 1, totalPages)} / {totalPages}
        </span>

        <button
          type="button"
          onClick={handleNext}
          disabled={currentPage >= totalPages - 1}
          aria-label="Next page"
          className="btn-foil inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[96px] sm:min-w-[104px] rounded-full px-5 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.18em] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer touch-manipulation"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </section>
  );
}
