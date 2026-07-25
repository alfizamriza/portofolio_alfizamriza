"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Reel = {
  label: string;
  image?: string;
  video?: string;
};

const reels: Reel[] = [
  { label: "LOOP EVENT", video: "/projects/upf-motion.mp4" },
  { label: "Loop Logo", video: "/projects/LOOP 64 TH.mp4" },
  { label: "OPening MTQ", video: "/projects/2. FIX.mp4" },
  { label: "Motion Pembukaan Acara MTQ", image: "/projects/layer 19.png" },
  { label: "Pelantikan Apindo", image: "/projects/layer 20.png" },
  { label: "USK AWARDS", image: "/projects/layer 18.png" },

];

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
            key={reel.label}
            data-cursor="Play"
            className="glass-panel-dark group relative h-[55vh] w-[70vw] shrink-0 overflow-hidden rounded-[2px] md:w-[38vw]"
          >
            {reel.video ? (
              <video
                src={reel.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            ) : reel.image ? (
              <Image
                src={reel.image}
                alt={reel.label}
                fill
                sizes="(min-width: 768px) 38vw, 70vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                priority={false}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-body text-sm uppercase tracking-widest text-paper/40 transition-opacity duration-300 group-hover:text-paper/70">
                {reel.label}
              </div>
            )}

            {/* Label overlay tetap muncul di atas foto/video */}
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/70 to-transparent p-4">
              <span className="font-body text-xs uppercase tracking-widest text-paper/80">
                {reel.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}