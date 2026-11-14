"use client";

import { useEffect, useRef } from "react";

// Overlapping palette circles with leader-line labels, after the brand board.
// Positions are percentages of a square stage; `depth` scales the cursor parallax.
const circles = [
  { color: "var(--maroon)", cx: 42, cy: 41, r: 26, depth: 1, float: "11s", label: "Design", anchor: [40, 19], dir: "up" },
  { color: "var(--grey)", cx: 70, cy: 22, r: 13, depth: 2.4, float: "8s", label: "Curiosity", anchor: [80, 22], dir: "right" },
  { color: "var(--navy)", cx: 72, cy: 58, r: 21, depth: 1.6, float: "13s", label: "Code", anchor: [91, 60], dir: "right" },
  { color: "var(--blush)", cx: 20, cy: 63, r: 13, depth: 2.8, float: "9s", label: "Detail", anchor: [10, 56], dir: "left" },
  { color: "var(--peach)", cx: 49, cy: 82, r: 17, depth: 2, float: "10s", label: "Care", anchor: [63, 84], dir: "right" },
];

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
      {circles.map((c, i) => (
        <div
          key={c.label}
          className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translate(calc(var(--mx, 0) * ${c.depth * -9}px), calc(var(--my, 0) * ${c.depth * -9}px))`,
          }}
        >
          <div className="circle-float absolute inset-0" style={{ "--float": c.float, animationDelay: `-${i * 1.7}s` }}>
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
            <div className="intro absolute inset-0" style={{ "--delay": `${1100 + i * 120}ms` }}>
              <Label text={c.label} anchor={c.anchor} dir={c.dir} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
