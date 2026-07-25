"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * A single cursor instance for the whole site. Elements opt in by adding
 * data-cursor="View" (or "Open" / "Play" / "Let's talk") — the label text
 * IS the data attribute value, so new sections don't need code changes here.
 */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<string | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isNativeTarget, setIsNativeTarget] = useState(false);
  const isTouch = useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(pointer: coarse)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(pointer: coarse)").matches,
    () => false
  );

  useEffect(() => {
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      setIsVisible(true);

      const element = e.target as HTMLElement | null;
      const nativeTarget = Boolean(
        element?.closest("input, textarea, select, [contenteditable='true']")
      );
      setIsNativeTarget(nativeTarget);

      const target = (e.target as HTMLElement)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const nextLabel = nativeTarget ? null : target?.dataset.cursor ?? null;

      if (labelRef.current !== nextLabel) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    const hide = () => {
      setIsVisible(false);
      setLabel(null);
      labelRef.current = null;
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", hide);
    };
  }, [isTouch]);

  if (isTouch || isNativeTarget) return null;

  return (
    <div
      ref={cursorRef}
      className={`pointer-events-none fixed left-0 top-0 z-[999] flex items-center justify-center rounded-full bg-paper text-ink shadow-[0_12px_34px_rgba(0,0,0,0.22)] transition-[height,width,opacity,background-color] duration-300 ease-out ${
        label ? "h-16 w-16" : "h-3 w-3"
      } ${isVisible ? "opacity-100" : "opacity-0"}`}
      aria-hidden
    >
      {label && (
        <span className="max-w-12 text-center font-body text-[10px] font-semibold uppercase leading-tight tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
}
