"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  BookMarked,
  List,
  Sparkles,
} from "lucide-react";
import {
  BOOK_PAGES,
  CHAPTER_INDEX,
  BookPageData,
  OpenWhenCard,
  MonthWish,
  QuoteBlock,
} from "@/config/bookPages";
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

function QuoteView({ quote }: { quote: QuoteBlock }) {
  return (
    <figure className="my-5 sm:my-6 pl-4 border-l-2 border-[#C5A16B]">
      <blockquote className="font-editorial-quote italic text-[19px] sm:text-[21px] leading-[1.55] text-[#123B30] whitespace-pre-line">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="mt-2 font-ui text-[12px] tracking-wide text-[#6A5A42]">
        — {quote.source}
      </figcaption>
    </figure>
  );
}

function StanzaBlock({ lines }: { lines: string[] }) {
  return (
    <div className="text-[17px] sm:text-[18.5px] leading-[1.72] text-[#25231F] space-y-0.5">
      {lines.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
}

function DuasInteractiveView({
  introStanza,
  duas,
  quote,
}: {
  introStanza: string[];
  duas: string[][];
  quote: QuoteBlock;
}) {
  const [duaIdx, setDuaIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="space-y-6">
      <QuoteView quote={quote} />
      <StanzaBlock lines={introStanza} />

      <div className="pt-2">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 font-ui text-[11px] uppercase tracking-[0.22em] text-[#91683C]">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A16B]" />
            Dua {duaIdx + 1} of {duas.length}
          </span>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="font-ui text-[11px] uppercase tracking-[0.18em] text-[#123B30] underline underline-offset-4 decoration-[#C5A16B] hover:text-[#542D36] cursor-pointer touch-manipulation"
          >
            {showAll ? "One by one" : "Show all"}
          </button>
        </div>

        {!showAll ? (
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={duaIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl bg-[#FBF6EA] p-6 sm:p-8 border border-[#C5A16B]/45 dua-glow text-center"
              >
                <div className="text-[18px] sm:text-[20px] leading-[1.78] text-[#123B30] font-editorial-quote italic space-y-1">
                  {duas[duaIdx].map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setDuaIdx((i) => Math.max(0, i - 1))}
                disabled={duaIdx === 0}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full border border-[#C5A16B]/50 px-4 py-2 font-ui text-[11px] uppercase tracking-[0.16em] text-[#123B30] disabled:opacity-35 cursor-pointer touch-manipulation hover:bg-[#EDE2CC]/70 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setDuaIdx((i) => Math.min(duas.length - 1, i + 1))
                }
                disabled={duaIdx === duas.length - 1}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full border border-[#C5A16B]/70 bg-[#123B30] px-5 py-2 font-ui text-[11px] uppercase tracking-[0.16em] text-[#F6EFDF] disabled:opacity-35 cursor-pointer touch-manipulation hover:bg-[#071D19] transition-colors"
              >
                Next Dua
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {duas.map((dua, i) => (
              <div
                key={i}
                className="rounded-xl bg-[#FBF6EA]/90 p-5 border border-[#C5A16B]/35 dua-glow"
              >
                <div className="text-[17px] sm:text-[18px] leading-[1.72] text-[#25231F] space-y-0.5">
                  {dua.map((line, j) => (
                    <p key={j}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MonthByMonthView({ wishes }: { wishes: MonthWish[] }) {
  const [selected, setSelected] = useState(0);
  const current = wishes[selected];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {wishes.map((item, idx) => {
          const active = idx === selected;
          return (
            <button
              key={item.month}
              type="button"
              onClick={() => setSelected(idx)}
              className={`min-h-[42px] rounded-xl border px-2 py-2 font-ui text-[11.5px] sm:text-[12px] tracking-wide transition-colors cursor-pointer touch-manipulation ${
                active
                  ? "bg-[#123B30] border-[#123B30] text-[#E7C98D] shadow-sm"
                  : "bg-[#FBF6EA]/80 border-[#C5A16B]/35 text-[#25231F] hover:border-[#C5A16B]"
              }`}
            >
              {item.month.slice(0, 3)}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.month}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl bg-[#FBF6EA] border border-[#C5A16B]/45 dua-glow p-6 sm:p-8 text-center"
        >
          <p className="font-ui text-[11px] uppercase tracking-[0.28em] text-[#91683C] mb-3">
            {current.month} 2027
          </p>
          <p className="font-heading text-[24px] sm:text-[28px] leading-[1.45] text-[#123B30]">
            {current.month}: {current.wish}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setSelected((i) => Math.max(0, i - 1))}
          disabled={selected === 0}
          className="min-h-[42px] inline-flex items-center gap-1 rounded-full border border-[#C5A16B]/45 px-4 font-ui text-[11px] uppercase tracking-[0.16em] text-[#123B30] disabled:opacity-35 cursor-pointer touch-manipulation"
        >
          <ChevronLeft className="w-4 h-4" />
          Prev
        </button>
        <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#6A5A42] tabular-nums">
          {selected + 1} / {wishes.length}
        </span>
        <button
          type="button"
          onClick={() => setSelected((i) => Math.min(wishes.length - 1, i + 1))}
          disabled={selected === wishes.length - 1}
          className="min-h-[42px] inline-flex items-center gap-1 rounded-full border border-[#C5A16B]/45 px-4 font-ui text-[11px] uppercase tracking-[0.16em] text-[#123B30] disabled:opacity-35 cursor-pointer touch-manipulation"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function OpenWhenCardsView({ cards }: { cards: OpenWhenCard[] }) {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="space-y-3">
      <p className="font-ui text-[12px] text-[#6A5A42] mb-4">
        Tap any card to open it whenever you need it.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((card, idx) => {
          const isOpen = openIndices.includes(idx);
          return (
            <button
              key={card.prompt}
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer touch-manipulation ${
                isOpen
                  ? "bg-[#FBF6EA] border-[#C5A16B] dua-glow"
                  : "bg-[#FBF6EA]/75 border-[#C5A16B]/35 hover:border-[#C5A16B]/80"
              }`}
            >
              <p className="font-heading text-[20px] leading-[1.3] font-semibold text-[#123B30]">
                {card.prompt}:
              </p>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.p
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 10 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden text-[17px] leading-[1.7] text-[#25231F]"
                  >
                    {card.message}
                  </motion.p>
                ) : (
                  <p className="mt-1.5 font-ui text-[11px] uppercase tracking-[0.2em] text-[#91683C]">
                    Tap to open
                  </p>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PageContent({ page }: { page: BookPageData }) {
  return (
    <div className="space-y-5">
      <header className="space-y-2 pb-2 border-b border-[#C5A16B]/35">
        <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.26em] text-[#91683C]">
          Chapter {page.chapterNumber}
        </p>
        <h2 className="font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.18] text-[#123B30]">
          {page.chapterTitle}
        </h2>
      </header>

      {page.kind === "stanzas" && (
        <div className="space-y-5 pt-1">
          {page.quote && <QuoteView quote={page.quote} />}
          {page.stanzas.map((stanza, i) => (
            <StanzaBlock key={i} lines={stanza} />
          ))}
        </div>
      )}

      {page.kind === "lessons" && (
        <div className="space-y-5 pt-1">
          {page.quote && <QuoteView quote={page.quote} />}
          {page.introStanzas?.map((stanza, i) => (
            <StanzaBlock key={i} lines={stanza} />
          ))}
          <div className="space-y-5 pt-1">
            {page.lessons.map((lesson) => (
              <div
                key={lesson.number}
                className="pl-4 border-l-2 border-[#C5A16B]/70 space-y-1"
              >
                <p className="text-[17px] sm:text-[18.5px] leading-[1.6] font-semibold text-[#123B30]">
                  {lesson.number}. {lesson.heading}
                </p>
                <div className="text-[17px] sm:text-[18px] leading-[1.7] text-[#25231F] space-y-0.5">
                  {lesson.lines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {page.outroStanzas?.map((stanza, i) => (
            <div key={i} className="pt-2">
              <StanzaBlock lines={stanza} />
            </div>
          ))}
        </div>
      )}

      {page.kind === "duas" && (
        <DuasInteractiveView
          quote={page.quote}
          introStanza={page.introStanza}
          duas={page.duas}
        />
      )}

      {page.kind === "months" && <MonthByMonthView wishes={page.wishes} />}

      {page.kind === "open-when" && <OpenWhenCardsView cards={page.cards} />}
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
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const totalPages = BOOK_PAGES.length;

  const goToPage = (nextIdx: number) => {
    if (nextIdx < 0) return;
    if (nextIdx >= totalPages) {
      onFinishBook();
      return;
    }
    const nextPage = BOOK_PAGES[nextIdx];
    const prevPage = BOOK_PAGES[currentPage];
    const isNewChapter = nextPage.chapterNumber !== prevPage.chapterNumber;
    setDirection(nextIdx >= currentPage ? 1 : -1);
    setCurrentPage(nextIdx);
    onPageTurn(isNewChapter);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goToPage(currentPage + 1);
      if (e.key === "ArrowLeft") goToPage(currentPage - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    // Do not turn page if the visitor is actively selecting text
    const sel = window.getSelection()?.toString();
    if (sel && sel.length > 0) {
      touchStartX.current = null;
      touchStartY.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    // Trigger swipe only for clear horizontal gestures
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goToPage(currentPage + 1);
      if (dx > 0 && currentPage > 0) goToPage(currentPage - 1);
    }
  };

  const activePage = BOOK_PAGES[currentPage];

  return (
    <section
      aria-label="A Little Letter of Appreciation — 2027"
      className="relative min-h-dvh w-full stage-emerald flex flex-col justify-between px-3 sm:px-6 safe-pt safe-pb safe-pl safe-pr overflow-x-hidden"
    >
      {/* Top minimal control bar */}
      <header className="relative z-30 w-full max-w-3xl mx-auto flex items-center justify-between gap-2 py-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onBackToCover}
            aria-label="Back to cover"
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] min-w-[42px] px-2.5 sm:px-3.5 rounded-full border border-[#C5A16B]/35 bg-[#071D19]/80 text-[#F6EFDF] hover:border-[#E7C98D] hover:text-[#E7C98D] transition-colors font-ui text-[11px] uppercase tracking-[0.16em] cursor-pointer touch-manipulation"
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
              className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] min-w-[42px] px-3 rounded-full border transition-colors font-ui text-[11px] uppercase tracking-[0.16em] cursor-pointer touch-manipulation ${
                chaptersOpen
                  ? "border-[#E7C98D] bg-[#123B30] text-[#E7C98D]"
                  : "border-[#C5A16B]/35 bg-[#071D19]/80 text-[#F6EFDF] hover:border-[#C5A16B] hover:text-[#E7C98D]"
              }`}
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">Chapters</span>
            </button>

            {chaptersOpen && (
              <div
                role="menu"
                aria-label="Jump to chapter"
                className="fixed sm:absolute left-3 right-3 sm:left-0 sm:right-auto top-16 sm:top-13 z-50 sm:w-72 max-h-[65dvh] overflow-y-auto page-scroll rounded-2xl border border-[#C5A16B]/40 bg-[#071D19]/98 backdrop-blur-xl p-2 shadow-[0_28px_56px_rgba(0,0,0,0.75)]"
              >
                <p className="px-3 py-2 font-ui text-[10px] uppercase tracking-[0.24em] text-[#C5A16B]">
                  All Chapters
                </p>
                {CHAPTER_INDEX.map((ch) => {
                  const isCurrent = activePage.chapterNumber === ch.chapterNumber;
                  return (
                    <button
                      key={ch.chapterNumber}
                      type="button"
                      onClick={() => {
                        setChaptersOpen(false);
                        goToPage(ch.firstPageIndex);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl font-ui text-[13px] transition-colors cursor-pointer touch-manipulation flex items-center gap-2.5 ${
                        isCurrent
                          ? "bg-[#123B30] text-[#E7C98D]"
                          : "text-[#F6EFDF]/85 hover:bg-[#123B30]/60 hover:text-[#E7C98D]"
                      }`}
                    >
                      <span className="text-[11px] tabular-nums text-[#C5A16B] w-5 shrink-0">
                        {ch.chapterNumber}.
                      </span>
                      <span className="truncate">{ch.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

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

      {/* Main ivory book page with 3D perspective page turn */}
      <main
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex-1 w-full max-w-3xl mx-auto py-3 sm:py-5 flex flex-col justify-center"
        style={{ perspective: "1800px" }}
      >
        <div
          className="relative rounded-2xl sm:rounded-3xl ivory-page border border-[#C5A16B]/58 overflow-hidden"
          style={{
            boxShadow:
              "4px 4px 0 #e5d8bd, 8px 8px 0 #d6c5a3, 0 34px 70px -16px rgba(0,0,0,0.74)",
          }}
        >
          {/* Subtle decorative inner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 sm:inset-4 rounded-xl sm:rounded-2xl border border-[#C5A16B]/22"
          />
          {/* Fine ornamental gold corner brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 w-4 h-4 border-t border-l border-[#C5A16B]/55" />
          <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4 w-4 h-4 border-t border-r border-[#C5A16B]/55" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#C5A16B]/55" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#C5A16B]/55" />
          {/* Subtle burgundy silk ribbon accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-8 sm:right-12 w-3 h-8 rounded-b-[2px] ribbon-bookmark opacity-90"
          />

          <div className="relative z-10 px-6 py-7 sm:px-11 sm:py-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={currentPage}
                initial={{
                  opacity: 0,
                  rotateY: direction > 0 ? 14 : -14,
                  x: direction > 0 ? 18 : -18,
                }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{
                  opacity: 0,
                  rotateY: direction > 0 ? -16 : 16,
                  x: direction > 0 ? -20 : 20,
                }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: direction > 0 ? "left center" : "right center",
                  transformStyle: "preserve-3d",
                }}
              >
                <PageContent page={activePage} />
              </motion.article>
            </AnimatePresence>

            {/* Small page number at bottom of the page */}
            <div className="mt-8 pt-4 border-t border-[#C5A16B]/25 flex items-center justify-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A16B]/45" />
              <span className="font-heading italic text-sm tracking-[0.2em] text-[#91683C] tabular-nums">
                {currentPage + 1} / {totalPages}
              </span>
              <span className="h-[1px] w-8 bg-[#C5A16B]/45" />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Back / Next navigation */}
      <footer className="relative z-20 w-full max-w-3xl mx-auto flex items-center justify-between gap-3 py-2.5">
        <button
          type="button"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage <= 0}
          aria-label="Back"
          className="inline-flex items-center justify-center gap-1.5 min-h-[46px] min-w-[104px] rounded-full border border-[#C5A16B]/45 bg-[#071D19]/85 px-5 py-2.5 font-ui text-[12px] uppercase tracking-[0.18em] text-[#F6EFDF] hover:bg-[#123B30] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer touch-manipulation"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <span className="hidden sm:inline font-ui text-[11px] uppercase tracking-[0.2em] text-[#C5A16B]/85 tabular-nums">
          Chapter {activePage.chapterNumber} of 15
        </span>

        <button
          type="button"
          onClick={() => goToPage(currentPage + 1)}
          aria-label={currentPage >= totalPages - 1 ? "Finish" : "Next"}
          className="btn-foil inline-flex items-center justify-center gap-1.5 min-h-[46px] min-w-[104px] rounded-full px-6 py-2.5 font-ui text-[12px] font-semibold uppercase tracking-[0.18em] cursor-pointer touch-manipulation"
        >
          <span>{currentPage >= totalPages - 1 ? "Finish" : "Next"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </section>
  );
}
