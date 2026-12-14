"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Overlapping palette circles with leader-line labels, after the brand board.
// Positions are percentages of a square stage; `depth` scales the cursor parallax;
// `fall` is [drop, sway, sway speed]: as you scroll past the hero each circle sinks (drop, in % of the
// stage), swinging side to side (sway, in %) as it goes. Small circles fall faster than big ones.
const circles = [
  { color: "var(--maroon)", cx: 34, cy: 44, r: 34, depth: 1, float: "11s", fall: [80, 8, 5], label: "Frontend", anchor: [0, 40], dir: "left" },
  { color: "var(--grey)", cx: 76, cy: 20, r: 18, depth: 2.4, float: "8s", fall: [170, 18, 7], label: "Data & ML", anchor: [94, 20], dir: "right" },
  { color: "var(--navy)", cx: 74, cy: 58, r: 26, depth: 1.6, float: "13s", fall: [120, -12, 4], label: "Backend", anchor: [100, 58], dir: "right" },
  { color: "var(--blush)", cx: 16, cy: 68, r: 18, depth: 2.8, float: "9s", fall: [200, -22, 6], label: "Design", anchor: [-1, 72], dir: "left" },
  { color: "var(--peach)", cx: 18, cy: 17, r: 15, depth: 2, float: "10s", fall: [150, 22, 8], label: "Mobile", anchor: [3, 17], dir: "left" },
];

// The portrait moves the same way, a little less than most circles so it still reads as the anchor.
const portraitMotion = { depth: 1.3, float: "12s" };

function Label({ text, anchor: [x, y], dir }) {
  const position = {
    up: "-translate-x-1/2 -translate-y-full flex-col items-center",
    right: "-translate-y-1/2 flex-row-reverse items-center",
    left: "-translate-x-full -translate-y-1/2 flex-row items-center",
  }[dir];
  const line = dir === "up" ? "mt-2 h-9 w-px" : "h-px w-8 sm:w-10";

  return (
    <span className={`absolute flex gap-2 ${position}`} style={{ left: `${x}%`, top: `${y}%` }}>
      <span className="caps whitespace-nowrap text-[0.6rem] text-ink/80">{text}</span>
      <span className={`${line} bg-ink/40`} />
    </span>
  );
}

export default function Circles() {
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    function onMove(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      stage.style.setProperty("--mx", x.toFixed(3));
      stage.style.setProperty("--my", y.toFixed(3));
    }
    window.addEventListener("pointermove", onMove);

    // Scroll progress through the hero (0 at the top, 1 a screen down) drives the fall.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const p = Math.min(1, window.scrollY / window.innerHeight);
        stage.style.setProperty("--sp", p.toFixed(3));
      });
    }
    if (!still) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={stageRef} className="relative aspect-square w-full" aria-hidden="true">
      {/* Back: the palette circles, peeking out from behind the portrait. */}
      {circles.map((c, i) => (
        <Drift key={c.label} c={c} i={i}>
          <div
            className="circle-pop absolute rounded-full mix-blend-multiply"
            style={{
              left: `${c.cx - c.r}%`,
              top: `${c.cy - c.r}%`,
              width: `${c.r * 2}%`,
              height: `${c.r * 2}%`,
              background: c.color,
              opacity: 0.92,
              "--delay": `${300 + i * 140}ms`,
            }}
          />
        </Drift>
      ))}

      {/* Front: the illustrated portrait (solid inside), drifting and floating like the circles.
          The image is taller than the square stage: its paint drips hang below the bottom edge. */}
      <Drift c={portraitMotion} i={circles.length}>
        <div className="intro absolute inset-0" style={{ "--delay": "500ms" }}>
          <Image
            src="/portrait-drip.png"
            alt=""
            width={900}
            height={1090}
            priority
            sizes="26rem"
            className="absolute left-0 top-0 h-auto w-full max-w-none"
          />
        </div>
      </Drift>

      {/* Top: the labels, moving with their circles but drawn above the portrait. */}
      {circles.map((c, i) => (
        <Drift key={c.label} c={c} i={i} label>
          <div className="intro absolute inset-0" style={{ "--delay": `${1100 + i * 120}ms` }}>
            <Label text={c.label} anchor={c.anchor} dir={c.dir} />
          </div>
        </Drift>
      ))}
    </div>
  );
}

// Cursor parallax, the scroll fall and the idle float, shared by a circle and its label so they
// move together. Labels fade out fast once the fall starts; the portrait has no fall and stays put.
function Drift({ c, i, label = false, children }) {
  const fall = c.fall
    ? {
        transform: `translate(calc(sin(calc(var(--sp, 0) * ${c.fall[2]}rad)) * ${c.fall[1]}%), calc(var(--sp, 0) * ${c.fall[0]}%)) scale(calc(1 - var(--sp, 0) * 0.2))`,
        transformOrigin: `${c.cx}% ${c.cy}%`,
        opacity: label ? "calc(1 - var(--sp, 0) * 3)" : "calc(1 - var(--sp, 0) * 0.35)",
      }
    : undefined;
  return (
    <div
      className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: `translate(calc(var(--mx, 0) * ${c.depth * -9}px), calc(var(--my, 0) * ${c.depth * -9}px))`,
      }}
    >
      <div className="absolute inset-0" style={fall}>
        <div className="circle-float absolute inset-0" style={{ "--float": c.float, animationDelay: `-${i * 1.7}s` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
