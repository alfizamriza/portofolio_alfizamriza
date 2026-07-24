"use client";

import React from "react";

export interface AuroraHeroProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  showSwitch?: boolean;
}

export function AuroraHero({
  title = "An awesome title",
  className,
  ...props
}: AuroraHeroProps) {
  const filterImageHref =
    "data:image/svg+xml," +
    encodeURIComponent(`
      <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'>
        <defs>
          <linearGradient id='orange' x1='0' y1='0' x2='1' y2='1'>
            <stop stop-color='#ffb15c' />
            <stop offset='0.45' stop-color='#ff7a1a' />
            <stop offset='1' stop-color='#4a1605' />
          </linearGradient>
        </defs>
        <rect width='1' height='1' fill='#090909' />
        <rect width='1' height='1' fill='url(#orange)' opacity='.8' />
      </svg>
    `);

  return (
    <section
      className={`aurora-hero-wrapper relative isolate h-full w-full overflow-hidden ${className ?? ""}`}
      {...props}
    >
      <style>{`
        .aurora-hero-wrapper {
          --stripe-color: #050505;
          --orange: #ff7a1a;
          background: #090909;
          font-family: var(--font-display);
        }
        .aurora-hero-bg {
          position: absolute;
          inset: -15%;
          width: 130%;
          height: 130%;
          background-image:
            repeating-linear-gradient(100deg, var(--stripe-color) 0%, var(--stripe-color) 7%, transparent 10%, transparent 12%, var(--stripe-color) 16%),
            repeating-linear-gradient(100deg, #3a1204 10%, var(--orange) 17%, #ffbd70 22%, #5a1d05 29%, #0a0a0a 36%);
          background-size: 300%, 200%;
          background-position: 50% 50%, 50% 50%;
          filter: blur(10px) saturate(150%);
          mask-image: radial-gradient(ellipse at 70% 35%, black 35%, transparent 78%);
          -webkit-mask-image: radial-gradient(ellipse at 70% 35%, black 35%, transparent 78%);
        }
        .aurora-hero-bg::after {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            repeating-linear-gradient(100deg, var(--stripe-color) 0%, var(--stripe-color) 7%, transparent 10%, transparent 12%, var(--stripe-color) 16%),
            repeating-linear-gradient(100deg, #4a1605 10%, var(--orange) 18%, #ffe0b2 23%, #5a1d05 30%, #0a0a0a 37%);
          background-size: 200%, 100%;
          mix-blend-mode: screen;
          opacity: 0.7;
          animation: aurora-drift 34s linear infinite;
        }
        .aurora-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          text-align: center;
          backdrop-filter: contrast(0.9) blur(8px) url(#fluted);
          -webkit-backdrop-filter: contrast(0.9) blur(8px) url(#fluted);
          background: linear-gradient(135deg, rgba(255, 122, 26, 0.12), rgba(0, 0, 0, 0.35));
        }
        .aurora-title {
          position: relative;
          z-index: 1;
          margin: 0;
          color: #fffaf2;
          font-size: clamp(3.25rem, 9vw, 9rem);
          font-weight: 600;
          line-height: 0.82;
          letter-spacing: -0.045em;
          text-transform: uppercase;
          text-shadow: 0 2px 0 rgba(0,0,0,.8), 0 0 28px rgba(255, 122, 26, .28);
        }
        .aurora-title::before {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          color: transparent;
          background: linear-gradient(100deg, #fff, #ff9b4a 45%, #fff4dd);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          -webkit-text-stroke: 1px rgba(255, 255, 255, .7);
          filter: url(#fluted);
          pointer-events: none;
        }
        @keyframes aurora-drift {
          from { background-position: 0% 50%, 0% 50%; }
          to { background-position: 350% 50%, 350% 50%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .aurora-hero-bg::after { animation: none; }
        }
      `}</style>

      <div className="aurora-hero-bg" />
      <div className="aurora-content">
        <h1 className="aurora-title" data-text={title}>
          {title}
        </h1>
      </div>

      <svg
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute", width: 0, height: 0, opacity: 0 }}
      >
        <filter id="fluted" primitiveUnits="objectBoundingBox">
          <feImage
            x="0"
            y="0"
            result="texture"
            href={filterImageHref}
            preserveAspectRatio="none"
            width=".03"
            height="1"
          />
          <feTile in="texture" result="tile" />
          <feGaussianBlur stdDeviation=".0001" in="tile" result="blur" />
          <feDisplacementMap
            scale=".08"
            xChannelSelector="R"
            yChannelSelector="G"
            in="SourceGraphic"
            in2="blur"
          />
        </filter>
      </svg>
    </section>
  );
}

export default AuroraHero;
