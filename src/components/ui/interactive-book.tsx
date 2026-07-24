"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RefreshCcw, X } from "lucide-react";

export interface BookPage {
  title?: string;
  content?: React.ReactNode;
  backContent?: React.ReactNode;
  image?: string;
  backImage?: string;
  pageNumber?: number;
}

export interface InteractiveBookProps {
  coverImage?: string;
  bookTitle?: string;
  bookAuthor?: string;
  pages: BookPage[];
  className?: string;
  /**
   * Page width in px. Height is derived automatically from the A4 ratio
   * (210 × 297mm) unless you override `aspectRatio`. Pass a smaller width
   * on mobile breakpoints via a wrapper if you need responsiveness.
   */
  width?: number;
  /** Override the page ratio, e.g. "1 / 1.2" for a squarer book. */
  aspectRatio?: string;
}

const A4_RATIO = "210 / 297";

export default function InteractiveBook({
  coverImage,
  bookTitle = "Untitled Book",
  bookAuthor = "Alfi Zamriza",
  pages,
  className = "",
  width = 420,
  aspectRatio = A4_RATIO,
}: InteractiveBookProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPageIndex, setCurrentPageIndex] = useState(-1);
  const [isHovering, setIsHovering] = useState(false);

  const [ratioW, ratioH] = aspectRatio.split("/").map((n) => parseFloat(n.trim()));
  const height = Math.round((width * ratioH) / ratioW);

  const resolvedCoverImage =
    coverImage ?? pages.find((page) => page.image)?.image ?? "/portrait-placeholder.svg";

  const BOOK_OPEN_DURATION = 1.4;
  const EASING: [number, number, number, number] = useMemo(() => [0.22, 1, 0.36, 1], []);

  const isLastPage = currentPageIndex >= pages.length - 1;
  const isFirstSpread = currentPageIndex < 0;

  const handleOpenBook = () => setIsOpen(true);

  const handleCloseBook = useCallback((event?: React.MouseEvent) => {
    event?.stopPropagation();
    setIsOpen(false);
    setCurrentPageIndex(-1);
  }, []);

  const nextPage = useCallback(
    (event?: React.MouseEvent) => {
      event?.stopPropagation();
      setCurrentPageIndex((previous) => Math.min(previous + 1, pages.length - 1));
    },
    [pages.length],
  );

  const prevPage = useCallback((event?: React.MouseEvent) => {
    event?.stopPropagation();
    setCurrentPageIndex((previous) => Math.max(previous - 1, -1));
  }, []);

  const restartBook = (event?: React.MouseEvent) => {
    event?.stopPropagation();
    setCurrentPageIndex(-1);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") nextPage();
      if (event.key === "ArrowLeft") prevPage();
      if (event.key === "Escape") handleCloseBook();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleCloseBook, isOpen, nextPage, prevPage]);

  // A page face: full-bleed image when provided (this is the case for
  // scanned/designed A4 pages), otherwise a text layout as fallback.
  const PageFace = ({
    image,
    title,
    content,
    pageNumber,
    align,
  }: {
    image?: string;
    title?: string;
    content?: React.ReactNode;
    pageNumber: number;
    align: "left" | "right";
  }) => {
    if (image) {
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#fdfbf7]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={title ?? `Page ${pageNumber}`}
            className="h-full w-full object-cover"
            draggable={false}
          />
          {title && (
            <div
              className={`absolute bottom-0 ${
                align === "left" ? "left-0" : "right-0"
              } w-full bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-10`}
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-white/90">
                {title}
              </p>
            </div>
          )}
          <span
            className={`absolute bottom-3 ${
              align === "left" ? "left-4" : "right-4"
            } font-sans text-[10px] tracking-wider text-white/70 mix-blend-difference`}
          >
            {pageNumber}
          </span>
        </div>
      );
    }

    return (
      <div className="flex h-full w-full flex-col bg-[#fdfbf7] p-8">
        <div
          className={`mb-4 font-sans text-xs tracking-wider text-neutral-400 ${
            align === "left" ? "text-right" : "text-left"
          }`}
        >
          {pageNumber}
        </div>
        <div className="prose prose-neutral flex max-w-none flex-1 select-none flex-col justify-center font-serif text-sm leading-relaxed text-neutral-700">
          {title && (
            <h3 className="mb-6 text-center text-xl font-medium tracking-tight text-neutral-800">
              {title}
            </h3>
          )}
          {content}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center ${className}`}
      style={{ minHeight: height + 140 }}
    >
      {/* Ambient glow — grounds the book instead of floating on flat black */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/10 blur-[100px]"
      />

      <div
        className="relative [perspective:2400px]"
        style={{ width: width * 2.15, height: height + 60 }}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
          style={{ width, height }}
          initial={{ x: "-50%", y: "-50%" }}
          animate={{ x: isOpen ? "calc(-50% + " + width / 2 + "px)" : "-50%", y: "-50%" }}
          transition={{ duration: BOOK_OPEN_DURATION, ease: EASING }}
        >
          {/* Grounding shadow — a soft ellipse under the spine */}
          <div
            aria-hidden
            className="absolute -bottom-8 left-1/2 h-6 w-[85%] -translate-x-1/2 rounded-full bg-black/40 blur-xl"
          />

          {/* Cover */}
          <motion.div
            className="absolute inset-0 h-full w-full origin-left"
            initial={{ rotateY: 0, zIndex: 100 }}
            animate={{
              rotateY: isOpen ? -180 : isHovering ? -12 : 0,
              zIndex: isOpen ? 0 : 100,
            }}
            transition={{
              rotateY: { duration: BOOK_OPEN_DURATION, ease: EASING },
              zIndex: { delay: isOpen ? BOOK_OPEN_DURATION * 0.6 : BOOK_OPEN_DURATION * 0.4 },
            }}
            style={{ transformStyle: "preserve-3d" }}
            onClick={!isOpen ? handleOpenBook : undefined}
            onHoverStart={() => !isOpen && setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
          >
            <div
              className="group absolute inset-0 h-full w-full cursor-pointer overflow-hidden rounded-l-[2px] rounded-r-md shadow-[0_30px_60px_-15px_rgba(0,0,0,0.6)] [backface-visibility:hidden]"
              style={{ transform: "translateZ(0.5px)" }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${resolvedCoverImage})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
              <div className="absolute bottom-6 left-5 right-5 text-left text-white">
                <h1 className="mb-1 font-serif text-lg font-bold leading-tight tracking-wide drop-shadow-md">
                  {bookTitle}
                </h1>
                <p className="inline-block border-t border-white/30 pt-1 font-sans text-[9px] uppercase tracking-widest opacity-90">
                  {bookAuthor}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 top-0 w-5 bg-gradient-to-r from-white/25 to-transparent opacity-40" />
              <div className="absolute bottom-0 left-[14px] top-0 w-px bg-black/30" />
            </div>

            <div
              className="absolute inset-0 flex h-full w-full cursor-pointer flex-col rounded-l-md rounded-r-[2px] border-r border-neutral-200 bg-[#fdfbf7] p-8 shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(0.5px)]"
              onClick={(event) => {
                event.stopPropagation();
                prevPage(event);
              }}
            >
              <div className="flex flex-1 flex-col items-center justify-center text-center opacity-80">
                <h2 className="mb-2 font-serif text-2xl tracking-wide text-neutral-800">
                  {bookTitle}
                </h2>
                <div className="mb-3 h-px w-8 bg-neutral-300" />
                <p className="font-sans text-xs uppercase tracking-widest text-neutral-500">
                  {pages.length} pages
                </p>
              </div>
            </div>
          </motion.div>

          {/* Inner pages */}
          <div className="absolute inset-0 z-0 h-full w-full [transform-style:preserve-3d]">
            {pages.map((page, index) => {
              const isFlipped = index <= currentPageIndex;
              const pageNumber = page.pageNumber ?? index + 1;

              return (
                <motion.div
                  key={`${pageNumber}-${index}`}
                  className="absolute inset-0 h-full w-full origin-left overflow-hidden rounded-l-[2px] rounded-r-md border border-neutral-100 bg-[#fdfbf7] shadow-sm"
                  style={{ transformStyle: "preserve-3d" }}
                  initial={{ rotateY: 0, zIndex: pages.length - index }}
                  animate={{
                    rotateY: isFlipped ? -180 : 0,
                    zIndex: isFlipped ? index + 1 : pages.length - index,
                  }}
                  transition={{ duration: 0.7, ease: [0.645, 0.045, 0.355, 1] }}
                >
                  <div
                    className="absolute inset-0 h-full w-full cursor-pointer [backface-visibility:hidden]"
                    style={{ transform: "translateZ(0.5px)" }}
                    onClick={(event) => {
                      event.stopPropagation();
                      nextPage(event);
                    }}
                  >
                    <PageFace
                      image={page.image}
                      title={page.title}
                      content={page.content}
                      pageNumber={pageNumber * 2 - 1}
                      align="right"
                    />
                    <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-8 bg-gradient-to-r from-black/10 to-transparent mix-blend-multiply" />
                  </div>

                  <div
                    className="absolute inset-0 h-full w-full cursor-pointer overflow-hidden border-r border-neutral-200 [backface-visibility:hidden] [transform:rotateY(180deg)_translateZ(0.5px)]"
                    onClick={(event) => {
                      event.stopPropagation();
                      prevPage(event);
                    }}
                  >
                    <PageFace
                      image={page.backImage}
                      title={undefined}
                      content={
                        page.backContent ?? (
                          <div className="flex flex-1 items-center justify-center opacity-[0.04]">
                            <span className="font-serif text-8xl font-bold italic text-black">
                              {pageNumber * 2}
                            </span>
                          </div>
                        )
                      }
                      pageNumber={pageNumber * 2}
                      align="left"
                    />
                    <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-8 bg-gradient-to-l from-black/10 to-transparent mix-blend-multiply" />
                  </div>
                </motion.div>
              );
            })}

            {/* Back cover / "The End" */}
            <div
              className="absolute inset-0 h-full w-full rounded-l-[2px] rounded-r-md border border-neutral-200 bg-[#fdfbf7] shadow-xl"
              style={{ transform: "translateZ(-1px)", zIndex: -1 }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center opacity-40">
                <p className="font-serif italic text-neutral-500">The End</p>
                <button
                  type="button"
                  onClick={restartBook}
                  className="mt-4 flex cursor-pointer items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-200"
                >
                  <RefreshCcw size={14} /> Read Again
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Page-turn arrows — sit outside the book, only while open */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.button
                type="button"
                aria-label="Previous page"
                disabled={isFirstSpread}
                initial={{ opacity: 0 }}
                animate={{ opacity: isFirstSpread ? 0.25 : 1 }}
                exit={{ opacity: 0 }}
                onClick={prevPage}
                className="absolute left-0 top-1/2 z-[200] -translate-y-1/2 rounded-full border border-neutral-200/60 bg-white/70 p-2 text-neutral-800 shadow-sm backdrop-blur-sm transition-transform hover:scale-110 hover:bg-white disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                type="button"
                aria-label="Next page"
                disabled={isLastPage}
                initial={{ opacity: 0 }}
                animate={{ opacity: isLastPage ? 0.25 : 1 }}
                exit={{ opacity: 0 }}
                onClick={nextPage}
                className="absolute right-0 top-1/2 z-[200] -translate-y-1/2 rounded-full border border-neutral-200/60 bg-white/70 p-2 text-neutral-800 shadow-sm backdrop-blur-sm transition-transform hover:scale-110 hover:bg-white disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <ChevronRight size={18} />
              </motion.button>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Close button */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            type="button"
            aria-label="Close book"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleCloseBook}
            className="absolute right-6 top-6 z-[300] rounded-full border border-neutral-200/60 bg-white/70 p-2 text-neutral-800 shadow-sm backdrop-blur-sm transition-all hover:scale-110 hover:bg-white hover:shadow-xl"
          >
            <X size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Page counter */}
      <AnimatePresence>
        {isOpen && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-6 font-sans text-xs uppercase tracking-[0.2em] text-paper/50"
          >
            {isFirstSpread ? "Cover" : `${currentPageIndex + 1} / ${pages.length}`}
          </motion.p>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          type="button"
          aria-label="Open book"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-6 flex cursor-pointer items-center gap-2 font-sans text-sm font-medium uppercase tracking-widest text-paper/60 transition-colors hover:text-paper"
          onClick={handleOpenBook}
        >
          Click to Open
          <ChevronRight size={14} className="animate-pulse" />
        </motion.button>
      )}
    </div>
  );
}
