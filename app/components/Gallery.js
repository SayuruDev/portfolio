"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Arrow from "./Arrow";

// How long each screenshot stays up before the slideshow moves on.
const SLIDE_MS = 5000;

// Screenshots in a browser-window frame, playing as a slideshow. A ring around the
// "next" arrow fills up to show the time left; when it is full, the next shot comes in.
// Hovering pans down the page; the tabs and arrows jump straight to a shot.
export default function Gallery({ images, title }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const elapsed = useRef(0);

  // Which way the slides move: 1 = forward (new shot in from the right), -1 = back.
  const [dir, setDir] = useState(1);
  const [leaving, setLeaving] = useState(-1);

  // Any change of slide (timer, tab or arrow) starts the ring again from empty. The direction is
  // set a frame before the slide changes, so the incoming shot starts on the correct side.
  const go = (next, way) => {
    elapsed.current = 0;
    if (ringRef.current) ringRef.current.style.strokeDashoffset = "100";
    const target = typeof next === "function" ? next(active) : next;
    if (target === active) return;
    setDir(way ?? (target > active ? 1 : -1));
    requestAnimationFrame(() => {
      setLeaving(active);
      setActive(target);
    });
  };
  const step = (d) => go((i) => (i + d + images.length) % images.length, d);

  // Only run while the gallery is on screen, so it isn't mid-way when you scroll to it.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  // The timer: fills the ring frame by frame, then moves to the next slide.
  useEffect(() => {
    // Paused while off screen or while the mouse is over the screenshot box.
    if (images.length < 2 || !visible || hovered) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      elapsed.current += now - last;
      last = now;
      const done = Math.min(1, elapsed.current / SLIDE_MS);
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(100 - done * 100);
      if (done >= 1) {
        step(1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, visible, hovered, images.length]);

  return (
    <div ref={rootRef} className="max-w-2xl">
      <figure
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group/frame overflow-hidden rounded-xl border border-line bg-paper shadow-[0_20px_50px_-25px_rgba(42,50,71,0.35)]">
        <div className="flex items-center gap-3 border-b border-line bg-paper-deep px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-maroon/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-peach/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-grey" />
          </span>
          <figcaption className="flex-1 truncate rounded-full bg-paper px-4 py-1 text-center text-sm text-muted">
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
              // The current shot sits in place; the one leaving slides out the far side; the rest wait,
              // hidden, on the side the next one will come in from.
              style={{
                transform: `translateX(${i === active ? 0 : i === leaving ? -dir * 8 : dir * 8}%)`,
              }}
              className={`object-cover object-top transition-[opacity,transform,object-position] duration-[700ms,700ms,4000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/frame:object-bottom ${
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
              onClick={() => go(i)}
              aria-pressed={i === active}
              className={`rounded-full px-4 py-1.5 text-base transition-colors duration-300 ${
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
          className="grid h-10 w-10 place-items-center rounded-full border border-line text-maroon transition-colors hover:bg-maroon hover:text-paper"
        >
          <Arrow dir="left" className="text-lg" />
        </button>
        <button
          onClick={() => step(1)}
          aria-label="Next screenshot"
          className="relative grid h-10 w-10 place-items-center rounded-full text-maroon transition-colors hover:bg-maroon hover:text-paper"
        >
          {/* Time-left ring: a faint track, plus a maroon stroke the timer draws around it. */}
          <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="20" cy="20" r="19" fill="none" stroke="var(--line)" strokeWidth="1.5" />
            {images.length > 1 && (
              <circle
                ref={ringRef}
                cx="20"
                cy="20"
                r="19"
                fill="none"
                stroke="var(--maroon)"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset="100"
              />
            )}
          </svg>
          <Arrow className="relative text-lg" />
        </button>
      </div>
    </div>
  );
}
