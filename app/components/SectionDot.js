"use client";

import { useEffect, useRef } from "react";

// A small palette circle in a section's side rail: an outline that fills in like a clock
// as you read through the section. Drawn in SVG so the outline and the fill share one exact
// outer edge (radius 50 of 100).
export default function SectionDot({ color }) {
  const ref = useRef(null);
  const pieRef = useRef(null);

  useEffect(() => {
    const section = ref.current.closest("section");
    const sticky = ref.current.parentElement; // the sticky block holding this dot and the label
    const pie = pieRef.current;
    let frame = 0;

    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Matches the sticky label: empty when it starts sticking under the header, full at the
        // moment it stops and starts scrolling away with the section's end (or at the bottom of the
        // page, for the last section, which can't scroll that far).
        const header = 64;
        const y = window.scrollY;
        const box = section.getBoundingClientRect();
        const rail = sticky.parentElement.getBoundingClientRect(); // the sticky block's containing column
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const start = Math.min(box.top + y - header, maxScroll);
        const end = Math.min(rail.bottom + y - header - sticky.offsetHeight, maxScroll);
        const read = end > start ? (y - start) / (end - start) : y >= end ? 1 : 0;
        const fill = Math.min(1, Math.max(0, read)) * 100;
        pie.style.strokeDasharray = `${fill.toFixed(2)} 100`;
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="hidden size-[1.3rem] md:block"
      style={{ color: `var(--${color})` }}
    >
      {/* Outline: outer edge at radius 50. */}
      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" />
      {/* Fill: a stroke as wide as the radius sweeps a wedge from 12 o'clock, out to radius 50. */}
      <circle
        ref={pieRef}
        cx="50"
        cy="50"
        r="25"
        fill="none"
        stroke="currentColor"
        strokeWidth="50"
        pathLength="100"
        strokeDasharray="0 100"
        transform="rotate(-90 50 50)"
      />
    </svg>
  );
}
