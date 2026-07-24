"use client";

import { useState } from "react";
import { Grid2X2, Shuffle } from "lucide-react";

export type CollageImage = {
  src: string;
  x: number;
  y: number;
  rotate: number;
  alt?: string;
};

type ImageCollageProps = {
  images: CollageImage[];
  className?: string;
  containerClassName?: string;
  imageClassName?: string;
};

export function ImageCollage({
  images,
  className = "",
  containerClassName = "",
  imageClassName = "",
}: ImageCollageProps) {
  const [scattered, setScattered] = useState(true);

  return (
    <div className={`relative min-h-[520px] overflow-hidden ${className}`}>
      <button
        type="button"
        data-cursor={scattered ? "Stack" : "Scatter"}
        onClick={() => setScattered((value) => !value)}
        className="absolute right-4 top-4 z-20 inline-flex size-11 items-center justify-center rounded-full border border-paper/20 bg-black/70 text-paper backdrop-blur transition-colors hover:border-orange hover:text-orange md:right-6 md:top-6"
        aria-label={scattered ? "Stack feed collage" : "Scatter feed collage"}
      >
        {scattered ? (
          <Grid2X2 className="size-4" strokeWidth={1.8} />
        ) : (
          <Shuffle className="size-4" strokeWidth={1.8} />
        )}
      </button>

      <div
        className={`relative mx-auto h-[520px] w-full max-w-[920px] ${containerClassName}`}
      >
        {images.map((image, index) => {
          const stackedOffset = (index - (images.length - 1) / 2) * 7;
          const transform = scattered
            ? `translate(calc(-50% + ${image.x}px), calc(-50% + ${image.y}px)) rotate(${image.rotate}deg)`
            : `translate(calc(-50% + ${stackedOffset}px), calc(-50% + ${stackedOffset * 0.45}px)) rotate(${stackedOffset * 0.35}deg)`;

          return (
            <figure
              key={`${image.src}-${index}`}
              className="absolute left-1/2 top-1/2 aspect-[4/5] w-[180px] overflow-hidden border border-paper/20 bg-paper/5 shadow-[0_28px_70px_rgba(0,0,0,0.42)] transition-[transform,filter,z-index] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-30 hover:!rotate-0 md:w-[230px]"
              style={{
                transform,
                zIndex: scattered ? index + 1 : images.length - index,
              }}
              data-cursor="View"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt ?? `Feed image ${index + 1}`}
                className={`h-full w-full object-cover grayscale transition duration-500 hover:scale-105 hover:grayscale-0 ${imageClassName}`}
                draggable={false}
              />
            </figure>
          );
        })}
      </div>
    </div>
  );
}
