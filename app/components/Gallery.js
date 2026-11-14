"use client";

import Image from "next/image";
import { useState } from "react";

// Screenshots in a browser-window frame. Hovering pans down the page;
// small text tabs switch between shots.
export default function Gallery({ images, title }) {
  const [active, setActive] = useState(0);
  const step = (d) => setActive((i) => (i + d + images.length) % images.length);

  return (
    <div className="max-w-2xl">
      <figure className="group/frame overflow-hidden rounded-xl border border-line bg-paper shadow-[0_20px_50px_-25px_rgba(42,50,71,0.35)]">
        <div className="flex items-center gap-3 border-b border-line bg-paper-deep px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-maroon/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-peach/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-grey" />
          </span>
          <figcaption className="flex-1 truncate rounded-full bg-paper px-4 py-1 text-center text-xs text-muted">
            {images[active].caption}
          </figcaption>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden">
          {images.map((img, i) => (
            <Image
              key={img.src}
              src={img.src}
              alt={`${title}: ${img.caption}`}
              fill
              quality={95}
              sizes="(min-width: 768px) 672px, 100vw"
              className={`object-cover object-top transition-[opacity,object-position] duration-[700ms,4000ms] ease-in-out group-hover/frame:object-bottom ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </figure>

      <div className="mt-4 flex items-center gap-2">
        <div className="flex flex-1 flex-wrap gap-1.5">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`rounded-full px-3 py-1 text-xs transition-colors duration-300 ${
                i === active ? "bg-maroon text-paper" : "text-muted hover:bg-paper-deep hover:text-ink"
              }`}
            >
              {img.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => step(-1)}
          aria-label="Previous screenshot"
          className="grid h-8 w-8 place-items-center rounded-full border border-line text-maroon transition-colors hover:bg-maroon hover:text-paper"
        >
          ←
        </button>
        <button
          onClick={() => step(1)}
          aria-label="Next screenshot"
          className="grid h-8 w-8 place-items-center rounded-full border border-line text-maroon transition-colors hover:bg-maroon hover:text-paper"
        >
          →
        </button>
      </div>
    </div>
  );
}
