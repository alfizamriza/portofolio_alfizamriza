"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reels = ["Trailer", "Wedding", "Commercial", "Reels", "Event"];

export default function MotionSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const scrollDistance = track.scrollWidth - window.innerWidth;
      if (scrollDistance <= 0) return;

      gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollDistance}`,
          scrub: true,
          pin: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="motion"
      className="relative h-screen overflow-hidden bg-gradient-to-br from-[#070707] via-[#111111] to-[#351506] text-paper"
    >
      <div className="absolute left-6 top-10 z-10 md:left-16">
        <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/50">
          03 — Motion Design
        </span>
        <h2 className="display-type mt-2 text-[10vw] md:text-[5vw]">Motion</h2>
      </div>

      <div ref={trackRef} className="flex h-full items-center gap-6 pl-6 pt-24 md:pl-16">
        {reels.map((reel) => (
          <div
            key={reel}
            data-cursor="Play"
            className="glass-panel-dark group relative h-[55vh] w-[70vw] shrink-0 overflow-hidden rounded-[2px] md:w-[38vw]"
          >
            {/* Swap this placeholder block for a <video> with
                preload="metadata" once footage is ready — autoplay
                the video on hover/inview rather than always-on. */}
            <div className="flex h-full w-full items-center justify-center font-body text-sm uppercase tracking-widest text-paper/40 transition-opacity duration-300 group-hover:text-paper/70">
              {reel}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
