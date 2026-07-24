"use client";

import { useState } from "react";
import PerspectiveCarousel, {
  type PerspectiveCarouselItem,
} from "@/components/ui/perspective-carousel";
import { ImageCollage, type CollageImage } from "@/components/ui/image-collage";
import InteractiveBook, { type BookPage } from "@/components/ui/interactive-book";

const categories = ["Poster", "Feed", "Logo", "Book", "Spanduk", "Social Media"];

const posterItems: PerspectiveCarouselItem[] = [
  {
    src: "/projects/sehati-placeholder.svg",
    title: "Sehati campaign",
  },
  {
    src: "/projects/trj-placeholder.svg",
    title: "TRJ launch poster",
  },
  {
    src: "/projects/credit-placeholder.svg",
    title: "Credit prediction",
  },
  {
    src: "/projects/sehati-placeholder.svg",
    title: "Digital product",
  },
  {
    src: "/projects/trj-placeholder.svg",
    title: "Barbershop story",
  },
  {
    src: "/projects/credit-placeholder.svg",
    title: "Data visual",
  },
];

const feedImages: CollageImage[] = [
  {
    src: "/projects/sehati-placeholder.svg",
    x: -250,
    y: -96,
    rotate: -11,
    alt: "Feed placeholder 1",
  },
  {
    src: "/projects/trj-placeholder.svg",
    x: -74,
    y: -36,
    rotate: 8,
    alt: "Feed placeholder 2",
  },
  {
    src: "/projects/credit-placeholder.svg",
    x: 156,
    y: -94,
    rotate: -7,
    alt: "Feed placeholder 3",
  },
  {
    src: "/projects/trj-placeholder.svg",
    x: -194,
    y: 112,
    rotate: 12,
    alt: "Feed placeholder 4",
  },
  {
    src: "/projects/sehati-placeholder.svg",
    x: 72,
    y: 116,
    rotate: -14,
    alt: "Feed placeholder 5",
  },
  {
    src: "/projects/credit-placeholder.svg",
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
    image: "/projects/01 Cover.png",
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
  }
];

export default function CreativeSection() {
  const [active, setActive] = useState<string | null>(null);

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
            className={`display-type text-[8vw] leading-none transition-colors md:text-[3.2vw] ${
              active === cat ? "text-orange" : "text-paper/35 hover:text-paper"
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

      {active === "Book" && (
        <div className="glass-panel-dark relative mt-14 overflow-hidden rounded-[2px] text-paper">
          <InteractiveBook pages={bookPages} />
        </div>
      )}

      {/* Other categories keep the editorial placeholder grid until their
          real collections are added. */}
      {active && active !== "Poster" && active !== "Feed" && active !== "Book" && (
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              data-cursor="View"
              className={`glass-panel group relative overflow-hidden border-paper/15 bg-paper/5 ${
                i % 5 === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"
              }`}
            >
              <div className="flex h-full w-full items-center justify-center font-body text-xs uppercase tracking-widest text-paper/45 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                {active} {i + 1}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
