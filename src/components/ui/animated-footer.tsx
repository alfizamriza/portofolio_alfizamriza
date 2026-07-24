"use client";

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

export interface AnimatedFooterProps {
  headingLines?: string[];
  leftImage?: string;
  rightImage?: string;
  background?: string;
  textColor?: string;
  asciiChars?: string;
  charColor?: string;
  hoverColor?: string;
  hoverCharColor?: string;
  columns?: number;
  cellSize?: number;
  fontSize?: number;
  parallaxStrength?: number;
  hoverRadius?: number;
  revealOnScroll?: boolean;
  revealed?: boolean;
  className?: string;
}

type Cell = {
  col: number;
  row: number;
  char: string;
  highlightEndTime: number;
};

type Hand = {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  cells: Map<string, Cell>;
  cellList: Cell[];
  columns: number;
  rows: number;
  cellSize: number;
  baselineOffset: number;
};

const DEFAULT_ASCII_CHARS = "........:::=+xX#0369";
const cn = (...classes: Array<string | undefined>) =>
  classes.filter(Boolean).join(" ");

function buildCells(image: HTMLImageElement, columns: number, ramp: string) {
  const rows = Math.max(
    1,
    Math.round(columns / (image.naturalWidth / image.naturalHeight || 1))
  );
  const sampler = document.createElement("canvas");
  sampler.width = columns;
  sampler.height = rows;
  const context = sampler.getContext("2d");
  const cells = new Map<string, Cell>();
  if (!context) return { rows, cells };

  context.drawImage(image, 0, 0, columns, rows);
  const pixels = context.getImageData(0, 0, columns, rows).data;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const offset = (row * columns + col) * 4;
      const alpha = pixels[offset + 3] / 255;
      const brightness =
        (pixels[offset] * 0.299 + pixels[offset + 1] * 0.587 + pixels[offset + 2] * 0.114) /
        255;
      const index = Math.min(
        ramp.length - 1,
        Math.floor((1 - brightness) * ramp.length)
      );
      if (alpha < 0.1 || ramp[index] === ".") continue;
      cells.set(`${col},${row}`, {
        col,
        row,
        char: ramp[index],
        highlightEndTime: 0,
      });
    }
  }
  return { rows, cells };
}

function highlightCluster(cells: Map<string, Cell>, start: Cell) {
  const now = Date.now();
  const touched = [start];
  let current = start;
  current.highlightEndTime = now + 360;

  for (let step = 0; step < 8; step += 1) {
    const neighbors: Cell[] = [];
    for (let row = -1; row <= 1; row += 1) {
      for (let col = -1; col <= 1; col += 1) {
        if (row === 0 && col === 0) continue;
        const next = cells.get(`${current.col + col},${current.row + row}`);
        if (next && !touched.includes(next)) neighbors.push(next);
      }
    }
    if (!neighbors.length) break;
    current = neighbors[Math.floor(Math.random() * neighbors.length)];
    current.highlightEndTime = now + 360 + step * 12;
    touched.push(current);
  }
}

export function AnimatedFooter({
  headingLines = ["Alfi Zamriza"],
  leftImage = "/portrait-placeholder.svg",
  rightImage = "/projects/trj-placeholder.svg",
  background = "#080808",
  textColor = "#fffaf2",
  asciiChars = DEFAULT_ASCII_CHARS,
  charColor = "#a94713",
  hoverColor = "#ff7a1a",
  hoverCharColor = "#080808",
  columns = 64,
  cellSize = 16,
  fontSize = 14,
  parallaxStrength = 18,
  hoverRadius = 8,
  revealOnScroll = true,
  revealed,
  className,
}: AnimatedFooterProps) {
  const rootRef = useRef<HTMLElement>(null);
  const leftWrapRef = useRef<HTMLDivElement>(null);
  const rightWrapRef = useRef<HTMLDivElement>(null);
  const leftCanvasRef = useRef<HTMLCanvasElement>(null);
  const rightCanvasRef = useRef<HTMLCanvasElement>(null);
  const animateInRef = useRef<() => void>(() => undefined);
  const animateOutRef = useRef<() => void>(() => undefined);
  const colorsRef = useRef({ charColor, hoverColor, hoverCharColor, parallaxStrength, hoverRadius });
  const signature = useMemo(
    () => JSON.stringify({ leftImage, rightImage, columns, cellSize, fontSize, asciiChars, revealOnScroll, headingLines }),
    [leftImage, rightImage, columns, cellSize, fontSize, asciiChars, revealOnScroll, headingLines]
  );

  useEffect(() => {
    colorsRef.current = { charColor, hoverColor, hoverCharColor, parallaxStrength, hoverRadius };
  }, [charColor, hoverColor, hoverCharColor, parallaxStrength, hoverRadius]);

  useEffect(() => {
    const root = rootRef.current;
    const leftWrap = leftWrapRef.current;
    const rightWrap = rightWrapRef.current;
    const canvases = [leftCanvasRef.current, rightCanvasRef.current];
    if (!root || !leftWrap || !rightWrap || canvases.some((canvas) => !canvas)) return;

    const hands: Hand[] = [];
    const setup = (image: HTMLImageElement, canvas: HTMLCanvasElement, direction: 1 | -1) => {
      const { rows, cells } = buildCells(image, columns, asciiChars);
      if (!cells.size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = columns * cellSize * dpr;
      canvas.height = rows * cellSize * dpr;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.font = `${fontSize}px monospace`;
      context.textAlign = "center";
      context.textBaseline = "alphabetic";
      const metrics = context.measureText("X");
      hands.push({
        canvas,
        context,
        cells,
        cellList: [...cells.values()],
        columns,
        rows,
        cellSize,
        baselineOffset: cellSize / 2 + (metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent) / 2 - metrics.actualBoundingBoxDescent,
      });
      canvas.dataset.direction = String(direction);
    };

    const load = (source: string, canvas: HTMLCanvasElement, direction: 1 | -1) => {
      const image = new Image();
      image.onload = () => setup(image, canvas, direction);
      image.src = source;
    };
    load(leftImage, canvases[0]!, 1);
    load(rightImage, canvases[1]!, -1);

    const pointer = { x: 0, y: 0 };
    const drift = { x: 0, y: 0 };
    const curtain = { offset: revealOnScroll && revealed !== true ? 125 : 0 };
    const render = (hand: Hand, now: number) => {
      const { context, cellList, cellSize: size } = hand;
      context.clearRect(0, 0, hand.columns * size, hand.rows * size);
      for (const cell of cellList) {
        const active = cell.highlightEndTime > now;
        if (active) {
          context.fillStyle = colorsRef.current.hoverColor;
          context.fillRect(cell.col * size, cell.row * size, size, size);
        }
        context.fillStyle = active ? colorsRef.current.hoverCharColor : colorsRef.current.charColor;
        context.fillText(cell.char, cell.col * size + size / 2, cell.row * size + hand.baselineOffset);
      }
    };
    const onPointerMove = (event: MouseEvent) => {
      const bounds = root.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / (bounds.width || 1) - 0.5) * colorsRef.current.parallaxStrength * 2;
      pointer.y = ((event.clientY - bounds.top) / (bounds.height || 1) - 0.5) * colorsRef.current.parallaxStrength * 2;
      hands.forEach((hand) => {
        const bounds = hand.canvas.getBoundingClientRect();
        const col = ((event.clientX - bounds.left) / bounds.width) * hand.columns;
        const row = ((event.clientY - bounds.top) / bounds.height) * hand.rows;
        let closest: Cell | undefined;
        let distance = Infinity;
        hand.cellList.forEach((cell) => {
          const nextDistance = Math.hypot(col - cell.col, row - cell.row);
          if (nextDistance < distance) {
            distance = nextDistance;
            closest = cell;
          }
        });
        if (closest && distance <= colorsRef.current.hoverRadius) highlightCluster(hand.cells, closest);
      });
    };
    window.addEventListener("mousemove", onPointerMove);
    let frame = 0;
    const tick = () => {
      const now = Date.now();
      hands.forEach((hand) => render(hand, now));
      drift.x += (pointer.x - drift.x) * 0.05;
      drift.y += (pointer.y - drift.y) * 0.05;
      [leftWrap, rightWrap].forEach((wrapper, index) => {
        const direction = index === 0 ? 1 : -1;
        const offset = index === 0 ? -curtain.offset : curtain.offset;
        wrapper.style.transform = `translateX(${offset}%) translate(${drift.x * direction}px, ${-drift.y}px)`;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const chars = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-af-char]"));
    const animateIn = () => {
      gsap.to(curtain, { offset: 0, duration: 1, ease: "power3.out" });
      gsap.to(chars, { yPercent: 0, duration: 1, stagger: 0.035, ease: "power3.out" });
    };
    const animateOut = () => {
      gsap.to(curtain, { offset: 125, duration: 0.4, ease: "power2.in" });
      gsap.to(chars, { yPercent: 125, duration: 0.4, stagger: 0.01, ease: "power2.in" });
    };
    animateInRef.current = animateIn;
    animateOutRef.current = animateOut;
    gsap.set(chars, { yPercent: curtain.offset ? 125 : 0 });

    let observer: IntersectionObserver | undefined;
    if (revealed === undefined && revealOnScroll) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) animateIn();
        else animateOut();
      }, { threshold: 0.25 });
      observer.observe(root);
    } else if (revealed === true || !revealOnScroll) {
      animateIn();
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onPointerMove);
      observer?.disconnect();
      gsap.killTweensOf([curtain, ...chars]);
    };
  }, [
    asciiChars,
    cellSize,
    columns,
    fontSize,
    leftImage,
    revealOnScroll,
    revealed,
    rightImage,
    signature,
  ]);

  useEffect(() => {
    if (revealed === undefined) return;
    if (revealed) animateInRef.current();
    else animateOutRef.current();
  }, [revealed]);

  const startsHidden = revealed !== undefined ? !revealed : revealOnScroll;
  return (
    <footer
      ref={rootRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{ backgroundColor: background, color: textColor }}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between overflow-hidden">
        <div ref={leftWrapRef} className="relative w-2/5 min-w-[160px] will-change-transform" style={{ transform: `translateX(-${startsHidden ? 125 : 0}%)` }}>
          <canvas ref={leftCanvasRef} className="block h-auto w-full" />
        </div>
        <div ref={rightWrapRef} className="relative w-2/5 min-w-[160px] will-change-transform" style={{ transform: `translateX(${startsHidden ? 125 : 0}%)` }}>
          <canvas ref={rightCanvasRef} className="block h-auto w-full" />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end gap-0 px-4 pb-6 md:pb-8">
        {headingLines.map((word, wordIndex) => (
          <h2 key={`${word}-${wordIndex}`} aria-label={word} className="max-w-full overflow-hidden whitespace-nowrap pb-[0.12em] font-display text-[clamp(2.4rem,9cqw,8rem)] font-semibold leading-[0.82] tracking-[-0.04em] text-paper">
            {Array.from(word).map((character, characterIndex) => (
              <span key={characterIndex} data-af-char className="inline-block text-shadow-[0_0_24px_rgba(255,122,26,0.3)]">
                {character === " " ? "\u00a0" : character}
              </span>
            ))}
          </h2>
        ))}
      </div>
    </footer>
  );
}

export default AnimatedFooter;
