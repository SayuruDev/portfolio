"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Overlapping palette circles with leader-line labels, after the brand board.
// Positions are percentages of a square stage; `depth` scales the cursor parallax.
const circles = [
  { color: "var(--maroon)", cx: 34, cy: 44, r: 34, depth: 1, float: "11s", label: "Frontend", anchor: [0, 40], dir: "left" },
  { color: "var(--grey)", cx: 76, cy: 20, r: 18, depth: 2.4, float: "8s", label: "Data & ML", anchor: [94, 20], dir: "right" },
  { color: "var(--navy)", cx: 74, cy: 58, r: 26, depth: 1.6, float: "13s", label: "Backend", anchor: [100, 58], dir: "right" },
  { color: "var(--blush)", cx: 16, cy: 68, r: 18, depth: 2.8, float: "9s", label: "Design", anchor: [-1, 72], dir: "left" },
  { color: "var(--peach)", cx: 18, cy: 17, r: 15, depth: 2, float: "10s", label: "Mobile", anchor: [3, 17], dir: "left" },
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
    return () => window.removeEventListener("pointermove", onMove);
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
        <Drift key={c.label} c={c} i={i}>
          <div className="intro absolute inset-0" style={{ "--delay": `${1100 + i * 120}ms` }}>
            <Label text={c.label} anchor={c.anchor} dir={c.dir} />
          </div>
        </Drift>
      ))}
    </div>
  );
}

// Cursor parallax plus the idle float, shared by a circle and its label so they move together.
function Drift({ c, i, children }) {
  return (
    <div
      className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: `translate(calc(var(--mx, 0) * ${c.depth * -9}px), calc(var(--my, 0) * ${c.depth * -9}px))`,
      }}
    >
      <div className="circle-float absolute inset-0" style={{ "--float": c.float, animationDelay: `-${i * 1.7}s` }}>
        {children}
      </div>
    </div>
  );
}
