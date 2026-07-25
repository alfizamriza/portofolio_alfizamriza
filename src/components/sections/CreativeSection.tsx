"use client";

import { useRef, useState } from "react";
import PerspectiveCarousel, {
  type PerspectiveCarouselItem,
} from "@/components/ui/perspective-carousel";
import { ImageCollage, type CollageImage } from "@/components/ui/image-collage";
import InteractiveBook, { type BookPage } from "@/components/ui/interactive-book";
import { RippleDisplacementSlider, type RippleSlide } from "@/components/ui/ripple-displacement-slider";
import { ScrollDissolveReveal } from "@/components/ui/scroll-dissolve-reveal";

const categories = ["Poster", "Feed", "Logo", "Book", "Spanduk", "Social Media"];

const posterItems: PerspectiveCarouselItem[] = [
  {
    src: "/poster/p1.jpg",
    title: "kumpulan",
  },
  {
    src: "/poster/p2.jpg",
    title: "kumpulan",
  },
  {
    src: "/poster/p3.jpg",
    title: "kumpulan",
  },
  {
    src: "/projects/WEBINAR.png",
    title: "WEBINAR INTERNATIONAL",
  },
  {
    src: "/projects/ICELTICS 2026.png",
    title: "ICELTICS 2026",
  },
  {
    src: "/projects/Jagoan Informatika.png",
    title: "Jagoan Informatika",
  },
  {
    src: "/projects/Flyer TS.png",
    title: "Flyer Ceramah",
  },
  {
    src: "/projects/FEED Seminar.png",
    title: "Seminar Nasional Infest XI",
  },
];

const feedImages: CollageImage[] = [
  {
    src: "/feed/SELAMAT.jpg",
    x: -250,
    y: -96,
    rotate: -11,
    alt: "Feed placeholder 1",
  },
  {
    src: "/feed/ULANG TAHUN.jpg",
    x: -74,
    y: -36,
    rotate: 8,
    alt: "Feed placeholder 2",
  },
  {
    src: "/feed/SUKMA BANGSA.jpg",
    x: 156,
    y: -94,
    rotate: -7,
    alt: "Feed placeholder 3",
  },
  {
    src: "/feed/01.png",
    x: -194,
    y: 112,
    rotate: 12,
    alt: "Feed placeholder 4",
  },
  {
    src: "/feed/02.png",
    x: 72,
    y: 116,
    rotate: -14,
    alt: "Feed placeholder 5",
  },
  {
    src: "/feed/03.png",
    x: 292,
    y: 88,
    rotate: 10,
    alt: "Feed placeholder 6",
  },
];

const bookPages: BookPage[] = [
  {
    title: "The 6 th ICELTICS 2026",
    content: "A visual direction built around warmth, clarity, and a human rhythm.",
    image: "/projects/01 COVER.png",
  },
  {
    title: "",
    content: "A launch story shaped into a bold, tactile sequence for the feed.",
    image: "/projects/02.png",
  },
  {
    title: "",
    content: "Information design that makes a complex product feel direct and legible.",
    image: "/projects/03.png",
  },
  {
    title: "",
    content: "Interface fragments, visual systems, and the details between the screens.",
    image: "/projects/04.png",
  },
  {
    title: "",
    content: "A character-led identity with a little edge and plenty of texture.",
    image: "/projects/05.png",
  },
  {
    title: "",
    content: "A visual system that balances the warmth of a human touch with the clarity of a digital product.",
    image: "/projects/06.png",
  },
  {
    title: "",
    content: "A bold, tactile sequence for the feed, shaped around a launch story.",
    image: "/projects/07.png",
  },
  {
    title: "",
    content: "Information design that makes a complex product feel direct and legible.",
    image: "/projects/08.png",
  },
  {
    title: "",
    content: "Interface fragments, visual systems, and the details between the screens.",
    image: "/projects/09.png",
  },
  {
    title: "",
    content: "A character-led identity with a little edge and plenty of texture.",
    image: "/projects/10.png",
  },
  {
    title: "",
    content: "A visual system that balances the warmth of a human touch with the clarity of a digital product.",
    image: "/projects/11.png",
  },
  {
    title: "",
    content: "A bold, tactile sequence for the feed, shaped around a launch story.",
    image: "/projects/12.png",
  },
  {
    title: "",
    content: "A bold, tactile sequence for the feed, shaped around a launch story.",
    image: "/projects/13 BACK.png",
  },
];

const logoSlides: RippleSlide[] = [
  {
    title: "Sukma Bangsa",
    description: "Identitas visual untuk lembaga pendidikan Sukma Bangsa.",
    image: "/feed/SUKMA BANGSA.jpg",
  },
  {
    title: "ICELTICS 2026",
    description: "Logo event untuk konferensi internasional ICELTICS 2026.",
    image: "/projects/ICELTICS 2026.png",
  },
  {
    title: "Jagoan Informatika",
    description: "Brand mark untuk kompetisi Jagoan Informatika.",
    image: "/projects/Jagoan Informatika.png",
  },
  {
    title: "Infest XI",
    description: "Logo untuk Seminar Nasional Infest XI.",
    image: "/projects/FEED Seminar.png",
  },
];

// Pasangan gambar untuk efek dissolve — tiap item = 1 transisi before → after.
// href = link ke postingan asli (Instagram/TikTok/dll), diklik untuk membuka di tab baru.
const socialMediaPairs: {
  front: string;
  back: string;
  label: string;
  href: string;
}[] = [
    {
      front: "/feed/01.png",
      back: "/feed/02.png",
      label: "Feed Highlight 01",
      href: "https://www.instagram.com/budaakkorporaat/", // ganti dengan link post asli
    },
    {
      front: "/feed/03.png",
      back: "/feed/SELAMAT.jpg",
      label: "Feed Highlight 02",
      href: "https://www.instagram.com/p/yyyyyyyyyyy/",
    },
    {
      front: "/feed/ULANG TAHUN.jpg",
      back: "/feed/SUKMA BANGSA.jpg",
      label: "Feed Highlight 03",
      href: "https://www.instagram.com/p/zzzzzzzzzzz/",
    },
  ];

export default function CreativeSection() {
  const [active, setActive] = useState<string | null>(null);
  const socialScrollRef0 = useRef<HTMLDivElement>(null);
  const socialScrollRef1 = useRef<HTMLDivElement>(null);
  const socialScrollRef2 = useRef<HTMLDivElement>(null);
  const socialScrollRefs = [socialScrollRef0, socialScrollRef1, socialScrollRef2];

  return (
    <section
      id="creative"
      className="chapter bg-[#090909] px-6 py-24 text-paper md:px-16"
    >
      <span className="font-body text-xs uppercase tracking-[0.3em] text-paper/60">
        02 — Visual Works
      </span>
      <h2 className="display-type mt-4 text-[13vw] md:text-[7vw]">Visual Works</h2>

      <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4">
        {categories.map((cat) => (
          <button
            key={cat}
            data-cursor="View"
            onClick={() => setActive(active === cat ? null : cat)}
            className={`display-type text-[8vw] leading-none transition-colors md:text-[3.2vw] ${active === cat ? "text-orange" : "text-paper/35 hover:text-paper"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {active === "Poster" && (
        <div className="glass-panel-dark relative mt-14 h-[480px] overflow-hidden rounded-[2px] bg-gradient-to-br from-[#151515] via-[#080808] to-[#2a1205] text-paper md:h-[560px]">
          <PerspectiveCarousel
            items={posterItems}
            defaultActiveIndex={2}
            slideWidth={210}
            rotationStep={52}
            loop
            className="h-full"
            imageClassName="rounded-[3px] border border-paper/20 grayscale transition-[filter] duration-500 hover:grayscale-0"
            labelClassName="font-body text-xs uppercase tracking-[0.18em] text-paper/80"
            controlsClassName="border-orange/70 bg-black/95 text-paper"
          />
        </div>
      )}

      {active === "Feed" && (
        <div className="glass-panel-dark relative mt-14 overflow-hidden rounded-[2px] bg-gradient-to-br from-[#151515] via-[#080808] to-[#2a1205] text-paper">
          <ImageCollage
            images={feedImages}
            className="min-h-[520px] md:min-h-[600px]"
            containerClassName="h-[520px] md:h-[600px]"
            imageClassName="rounded-[2px]"
          />
        </div>
      )}

      {active === "Logo" && (
        <div className="glass-panel-dark relative mt-14 h-[480px] overflow-hidden rounded-[2px] md:h-[560px]">
          <RippleDisplacementSlider
            slides={logoSlides}
            className="bg-[#0d0d0d]"
          />
        </div>
      )}

      {active === "Book" && (
        <div className="glass-panel-dark relative mt-14 overflow-hidden rounded-[2px] text-paper">
          <InteractiveBook pages={bookPages} />
        </div>
      )}

      {active === "Social Media" && (
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-10 justify-items-center">
          {socialMediaPairs.map((pair, i) => (
            <a
              key={pair.label}
              href={pair.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="w-full max-w-[320px] flex flex-col items-center"
            >
              <p className="mb-4 text-center font-body text-xs uppercase tracking-[0.15em] text-paper/50">
                {pair.label}
              </p>

              {/* Phone Mockup Frame */}
              <div className="relative w-full aspect-[9/16] rounded-[36px] border-[10px] border-[#1e1e21] bg-[#0c0c0e] shadow-[0_20px_50px_rgba(0,0,0,0.8)] ring-1 ring-white/10 overflow-hidden">
                {/* Dynamic Island / Speaker Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-3.5 bg-[#1e1e21] rounded-full z-20 flex items-center justify-center pointer-events-none">
                  <div className="w-1 h-1 rounded-full bg-black/60 mr-1.5" />
                  <div className="w-8 h-0.5 bg-white/5 rounded-full" />
                </div>

                {/* Inner Scrollable Viewport with hidden scrollbars */}
                <div
                  ref={socialScrollRefs[i]}
                  className="w-full h-full overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                  <ScrollDissolveReveal
                    imageFront={pair.front}
                    imageBack={pair.back}
                    scrollContainerRef={socialScrollRefs[i]}
                    scrollLength="1800px"
                    stickyClassName="h-full"
                    className="bg-transparent"
                  />
                </div>
              </div>

              <span className="mt-4 text-center font-body text-[11px] uppercase tracking-wider text-paper/30 animate-pulse">
                Scroll/swipe inside
              </span>
            </a>
          ))}
        </div>
      )
      }

      {/* Placeholder untuk kategori lain (Spanduk) yang belum punya koleksi asli */}
      {
        active && !["Poster", "Feed", "Logo", "Book", "Social Media"].includes(active) && (
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                data-cursor="View"
                className={`glass-panel group relative overflow-hidden border-paper/15 bg-paper/5 ${i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
                  }`}
              >
                <div className="flex h-full w-full items-center justify-center font-body text-xs uppercase tracking-widest text-paper/45 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                  {active} {i + 1}
                </div>
              </div>
            ))}
          </div>
        )
      }
    </section >
  );
}