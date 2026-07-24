"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { GenerateButton } from "@/components/ui/generate-button";
import AuroraHero from "@/components/ui/aurora-hero";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const geometryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Entrance: name rises in first, role follows, then the portrait
      // scales in from behind the type — a small "camera zoom out" beat.
      tl.fromTo(
        nameRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1 }
      )
        .fromTo(
          roleRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9 },
          "-=0.6"
        )
        .fromTo(
          photoRef.current,
          { scale: 1.15, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2 },
          "-=0.7"
        );

      const scrollState = {
        trigger: rootRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      };

      gsap.fromTo(
        photoRef.current,
        { xPercent: 0, yPercent: 0 },
        { xPercent: -8, yPercent: 6, ease: "none", scrollTrigger: scrollState }
      );
      gsap.fromTo(
        nameRef.current,
        { xPercent: 0, yPercent: 0, opacity: 1, scale: 1, rotationY: 0 },
        {
          xPercent: 6,
          opacity: 0.3,
          scale: 1.16,
          rotationY: -6,
          transformOrigin: "left center",
          ease: "none",
          immediateRender: false,
          scrollTrigger: scrollState,
        }
      );
      gsap.fromTo(
        roleRef.current,
        { xPercent: 0, opacity: 1, scale: 1 },
        {
          xPercent: 6,
          opacity: 0.3,
          scale: 1.05,
          transformOrigin: "left center",
          ease: "none",
          immediateRender: false,
          scrollTrigger: scrollState,
        }
      );
      gsap.fromTo(
        geometryRef.current,
        { scale: 1, yPercent: 0, opacity: 0.45 },
        {
          scale: 1.45,
          yPercent: 8,
          opacity: 0.72,
          ease: "none",
          immediateRender: false,
          scrollTrigger: scrollState,
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="chapter relative overflow-hidden bg-gradient-to-br from-[#ff7a1a] via-[#d94f0b] to-[#090909] px-6 text-paper md:px-16"
    >
      <AuroraHero
        title=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          position: "absolute",
          inset: 0,
          height: "100svh",
          width: "100%",
        }}
      />

      {/* <div ref={geometryRef} className="pointer-events-none absolute inset-0 z-0 opacity-45">
        <FloatingGeometry className="h-full w-full" />
      </div> */}

      <div className="relative z-10 mt-16 md:mt-0">
        <div className="overflow-hidden">
          <div ref={nameRef} className="display-type text-[16vw] md:text-[9vw]">
            Alfi Zamriza
          </div>
        </div>

        <div className="mt-6 overflow-hidden md:mt-10">
          <div
            ref={roleRef}
            className="display-type text-[7vw] leading-[0.95] text-paper/90 md:text-[3.4vw]"
          >
            Software Engineer
            <br />
            <span className="text-orange">&amp; Creative Designer</span>
          </div>
        </div>

        <p className="mt-8 max-w-md font-body text-sm text-paper/80 md:text-base">
          Building modern software, crafting visual experiences.
        </p>

        <div className="mt-10" data-cursor="View">
          <GenerateButton
            hue={28}
            aria-label="Explore works"
            onClick={() => {
              document.getElementById("software")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          />
        </div>
      </div>

      {/* Portrait — replace the src below with the real photo. Sits large,
          bottom-anchored, so display type reads as partially covered by it
          on wider screens, matching the poster reference. */}
      <div
        ref={photoRef}
        className="pointer-events-none absolute bottom-0 right-0 h-[70vh] w-[55vw] md:h-[95vh] md:w-[42vw]"
      >
        <div className="relative h-full w-full">
          <Image
            src="/portrait-placeholder.svg"
            alt="Alfi Zamriza portrait"
            fill
            priority
            className="object-cover object-bottom grayscale"
          />
        </div>
      </div>
    </section>
  );
}
