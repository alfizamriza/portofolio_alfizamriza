"use client";

import React, { useState } from "react";

export interface GenerateButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  hue?: number;
  isGenerating?: boolean;
}

export function GenerateButton({
  hue = 210,
  isGenerating: controlledIsGenerating,
  className,
  onClick,
  ...props
}: GenerateButtonProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isGenerating =
    controlledIsGenerating !== undefined ? controlledIsGenerating : isFocused;

  return (
    <div className="relative inline-block group">
      <style>{`
        .gen-btn {
          --highlight-color-hue: ${hue}deg;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 10.5rem;
          padding: 0.65em 1rem 0.65em 1.15rem;
          overflow: hidden;
          color: #f5f5f5;
          background: #101010;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 999px;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.2), 0 12px 28px rgba(0, 0, 0, 0.22);
          cursor: pointer;
          transition: border-color 0.4s ease, box-shadow 0.4s ease, background 0.4s ease;
        }
        .gen-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(115deg, transparent 20%, hsla(var(--highlight-color-hue), 100%, 70%, 0.55), transparent 70%);
          transform: translateX(-120%);
          transition: transform 0.7s ease;
        }
        .gen-btn:hover,
        .gen-btn[data-generating="true"] {
          border-color: hsla(var(--highlight-color-hue), 100%, 80%, 0.7);
          background: hsla(var(--highlight-color-hue), 50%, 16%, 0.8);
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.25), 0 14px 36px hsla(var(--highlight-color-hue), 100%, 45%, 0.24);
        }
        .gen-btn:hover::before,
        .gen-btn[data-generating="true"]::before { transform: translateX(120%); }
        .gen-btn-svg {
          position: relative;
          z-index: 1;
          width: 1.4rem;
          height: 1.4rem;
          margin-right: 0.55rem;
          fill: #e8e8e8;
          filter: drop-shadow(0 0 3px hsla(var(--highlight-color-hue), 100%, 70%, 0.65));
          animation: gen-flicker 2s linear infinite;
        }
        .gen-txt-wrapper { position: relative; z-index: 1; display: flex; align-items: center; min-width: 6.5em; font-family: var(--font-body); font-size: 0.75rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; }
        .gen-txt-1, .gen-txt-2 { position: absolute; white-space: nowrap; }
        .gen-txt-1 { position: relative; animation: gen-appear 0.6s ease forwards; }
        .gen-txt-2 { opacity: 0; }
        .gen-btn[data-generating="true"] .gen-txt-1 { animation: gen-hide 0.3s ease 0.8s forwards; }
        .gen-btn[data-generating="true"] .gen-txt-2 { animation: gen-show 0.3s ease 0.8s forwards; }
        .gen-btn-letter { display: inline-block; color: rgba(255, 255, 255, 0.55); animation: gen-letter 2s ease-in-out infinite; }
        .gen-btn[data-generating="true"] .gen-btn-letter { animation: gen-focus 1s ease-in-out infinite; }
        @keyframes gen-appear { from { opacity: 0; } to { opacity: 1; } }
        @keyframes gen-hide { to { opacity: 0; } }
        @keyframes gen-show { from { opacity: 0; } to { opacity: 1; } }
        @keyframes gen-letter { 50% { color: #fff; text-shadow: 0 0 4px hsla(var(--highlight-color-hue), 100%, 80%, 0.8); } }
        @keyframes gen-focus { 50% { color: #fff; transform: translateY(-2px) scale(1.12); filter: blur(0.5px); } }
        @keyframes gen-flicker { 50% { opacity: 0.42; } }
        @media (prefers-reduced-motion: reduce) { .gen-btn *, .gen-btn::before { animation: none !important; transition: none !important; } }
      `}</style>
      <button
        type="button"
        className={`gen-btn ${className ?? ""}`}
        data-generating={isGenerating}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onClick={(event) => {
          setIsFocused(true);
          onClick?.(event);
        }}
        {...props}
      >
        <svg className="gen-btn-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
        </svg>
        <span className="gen-txt-wrapper">
          <span className="gen-txt-1">
            {"Explore".split("").map((letter, index) => (
              <span key={`explore-${index}`} className="gen-btn-letter">{letter}</span>
            ))}
          </span>
          <span className="gen-txt-2">
            {"Exploring".split("").map((letter, index) => (
              <span key={`exploring-${index}`} className="gen-btn-letter">{letter}</span>
            ))}
          </span>
        </span>
      </button>
    </div>
  );
}

export default GenerateButton;
