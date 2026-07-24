"use client";

import type { ComponentType, CSSProperties } from "react";
import {
  Atom,
  Braces,
  Code2,
  Database,
  Film,
  Flame,
  Layers3,
  PenTool,
  Server,
  Sparkles,
  Wind,
} from "lucide-react";

type OrbitItem = {
  id: string;
  label: string;
  color: string;
  x: number;
  y: number;
  delay: number;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

const orbitRings = [
  { id: "inner", className: "who-orbit-inner", speed: 18 },
  { id: "middle", className: "who-orbit-middle", speed: 26 },
  { id: "outer", className: "who-orbit-outer", speed: 36 },
];

const orbitItems: OrbitItem[] = [
  { id: "react", label: "React", color: "#61dafb", x: 32, y: 44, delay: 0, Icon: Atom },
  { id: "next", label: "Next.js", color: "#fff7e7", x: 49, y: 66, delay: -1.8, Icon: Code2 },
  { id: "tailwind", label: "Tailwind", color: "#38bdf8", x: 68, y: 42, delay: -0.6, Icon: Wind },
  { id: "typescript", label: "TypeScript", color: "#3178c6", x: 20, y: 39, delay: -2.4, Icon: Braces },
  { id: "laravel", label: "Laravel", color: "#ff4f32", x: 60, y: 29, delay: -1.2, Icon: Flame },
  { id: "figma", label: "Figma", color: "#ff7a1a", x: 34, y: 73, delay: -3.2, Icon: PenTool },
  { id: "node", label: "Node.js", color: "#7dd56f", x: 81, y: 54, delay: -2.9, Icon: Server },
  { id: "supabase", label: "Supabase", color: "#3ecf8e", x: 49, y: 19, delay: -4, Icon: Database },
  { id: "motion", label: "Motion", color: "#ffc46b", x: 18, y: 61, delay: -1.5, Icon: Film },
  { id: "systems", label: "Systems", color: "#ffffff", x: 73, y: 77, delay: -2.1, Icon: Layers3 },
];

export default function WhoOrbitSystem() {
  return (
    <div
      className="relative mt-14 min-h-[430px] overflow-hidden border-y border-paper/15 bg-black/25 py-8 md:min-h-[560px] lg:min-h-[640px]"
      data-cursor="Orbit"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,122,26,0.15),transparent_22%),radial-gradient(circle_at_18%_10%,rgba(255,251,244,0.06),transparent_24%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-paper/10 to-transparent" />

      <div className="relative mx-auto flex aspect-[16/10] h-full min-h-[390px] w-full max-w-[980px] items-center justify-center md:min-h-[520px]">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {orbitRings.map((ring) => (
            <div
              key={ring.id}
              className={`who-orbit-ring ${ring.className}`}
              style={{ "--orbit-speed": `${ring.speed}s` } as CSSProperties}
            >
              <span className="who-orbit-spark" />
            </div>
          ))}
        </div>

        <div className="who-core">
          <div className="who-core-glow" />
          <div className="who-core-shell">
            <Sparkles className="size-8 text-orange md:size-10" strokeWidth={1.5} />
          </div>
        </div>

        <div className="absolute inset-0 z-10">
          {orbitItems.map((item) => {
            const Icon = item.Icon;

            return (
              <button
                key={item.id}
                type="button"
                className="who-chip group"
                style={
                  {
                    "--node-color": item.color,
                    "--chip-x": `${item.x}%`,
                    "--chip-y": `${item.y}%`,
                    "--float-delay": `${item.delay}s`,
                  } as CSSProperties
                }
                aria-label={item.label}
              >
                <span className="who-chip-icon">
                  <Icon className="size-4" strokeWidth={1.8} />
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .who-core {
          position: absolute;
          z-index: 8;
          display: grid;
          place-items: center;
          transform: translateY(-4px);
        }

        .who-core-glow {
          position: absolute;
          width: 220px;
          height: 150px;
          border-radius: 9999px;
          background: radial-gradient(circle, rgba(255, 122, 26, 0.34), transparent 62%);
          filter: blur(18px);
          transform: scaleY(0.58) rotate(-10deg);
        }

        .who-core-shell {
          position: relative;
          display: grid;
          width: 82px;
          height: 82px;
          place-items: center;
          border: 1px solid rgba(255, 122, 26, 0.62);
          border-radius: 9999px;
          background:
            radial-gradient(circle at 35% 25%, rgba(255, 251, 244, 0.16), transparent 34%),
            rgba(8, 8, 8, 0.9);
          box-shadow:
            0 0 46px rgba(255, 122, 26, 0.44),
            inset 0 1px 0 rgba(255, 251, 244, 0.22);
        }

        .who-orbit-ring {
          position: absolute;
          width: var(--orbit-width);
          height: var(--orbit-height);
          border: 1px dashed rgba(255, 251, 244, 0.16);
          border-radius: 9999px;
          transform: rotate(-10deg);
          box-shadow:
            inset 0 0 30px rgba(255, 122, 26, 0.03),
            0 0 54px rgba(255, 251, 244, 0.025);
        }

        .who-orbit-inner {
          --orbit-width: min(56vw, 410px);
          --orbit-height: min(22vw, 160px);
        }

        .who-orbit-middle {
          --orbit-width: min(76vw, 650px);
          --orbit-height: min(32vw, 270px);
        }

        .who-orbit-outer {
          --orbit-width: min(100vw, 880px);
          --orbit-height: min(44vw, 390px);
        }

        .who-orbit-spark {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: var(--color-orange);
          box-shadow: 0 0 18px rgba(255, 122, 26, 0.8);
          animation: whoSpark var(--orbit-speed) linear infinite;
        }

        .who-chip {
          position: absolute;
          left: var(--chip-x);
          top: var(--chip-y);
          display: inline-flex;
          min-width: max-content;
          align-items: center;
          gap: 8px;
          border: 1px solid rgba(255, 251, 244, 0.18);
          border-radius: 9999px;
          background: rgba(16, 16, 16, 0.9);
          padding: 10px 14px;
          color: var(--color-paper);
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 700;
          line-height: 1;
          box-shadow:
            0 10px 34px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(16px);
          transform: translate(-50%, -50%);
          animation: whoChipFloat 5.5s ease-in-out infinite;
          animation-delay: var(--float-delay);
          transition:
            border-color 350ms var(--ease-cinematic),
            box-shadow 350ms var(--ease-cinematic),
            scale 350ms var(--ease-cinematic);
        }

        .who-chip-icon {
          display: grid;
          place-items: center;
          color: var(--node-color);
          filter: drop-shadow(0 0 8px color-mix(in srgb, var(--node-color), transparent 45%));
        }

        .who-chip:hover,
        .who-chip:focus-visible {
          border-color: color-mix(in srgb, var(--node-color), transparent 15%);
          box-shadow:
            0 16px 42px rgba(0, 0, 0, 0.55),
            0 0 28px color-mix(in srgb, var(--node-color), transparent 76%),
            inset 0 1px 0 rgba(255, 255, 255, 0.22);
          scale: 1.1;
        }

        .who-chip:focus-visible {
          outline: 2px solid var(--color-orange);
          outline-offset: 4px;
        }

        @keyframes whoSpark {
          from {
            transform: rotate(0deg) translateX(calc(var(--orbit-width) / 2)) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(calc(var(--orbit-width) / 2)) rotate(-360deg);
          }
        }

        @keyframes whoChipFloat {
          0%,
          100% {
            translate: 0 0;
          }
          50% {
            translate: 0 -8px;
          }
        }

        @media (max-width: 767px) {
          .who-orbit-inner {
            --orbit-width: 270px;
            --orbit-height: 110px;
          }

          .who-orbit-middle {
            --orbit-width: 390px;
            --orbit-height: 190px;
          }

          .who-orbit-outer {
            --orbit-width: 520px;
            --orbit-height: 280px;
          }

          .who-chip {
            gap: 6px;
            padding: 8px 10px;
            font-size: 11px;
          }

          .who-core-shell {
            width: 68px;
            height: 68px;
          }
        }
      `}</style>
    </div>
  );
}
