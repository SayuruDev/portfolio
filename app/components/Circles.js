"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Overlapping palette circles with leader-line labels, after the brand board.
// Positions are percentages of a square stage; `depth` scales the cursor parallax;
// `fall` is [drop, sway, sway speed]: over the first screen of scrolling each circle sinks (drop, in % of
// the stage), swinging side to side (sway, in %). Small circles fall faster than big ones.
// `roam` is [height, start, pace, size] for the rest of the page: each circle keeps to its own height on
// screen (fraction of the viewport), swinging edge to edge at its own pace, at about `size` px across.
// `swap` is the colour it turns while passing over a section of its own colour, so it never disappears.
// The circles keep the original palette whatever the theme, so you always see the colour you pop.
const palette = { maroon: "#94606a", navy: "#344768", peach: "#dfa390", blush: "#dbc1c1", grey: "#d4d0cb" };

const circles = [
  { tone: "maroon", color: palette.maroon, cx: 34, cy: 44, r: 34, depth: 1, float: "11s", fall: [80, 8, 5], roam: [0.42, 0, 0.55, 130], swap: "var(--peach)", label: "Frontend", anchor: [0, 40], dir: "left" },
  { tone: "grey", color: palette.grey, cx: 76, cy: 20, r: 18, depth: 2.4, float: "8s", fall: [170, 18, 7], roam: [0.22, 2.4, 0.8, 80], swap: "var(--navy)", label: "Data & ML", anchor: [94, 20], dir: "right" },
  { tone: "navy", color: palette.navy, cx: 74, cy: 58, r: 26, depth: 1.6, float: "13s", fall: [120, -12, 4], roam: [0.7, 4.4, 0.65, 105], swap: "var(--peach)", label: "Backend", anchor: [100, 58], dir: "right" },
  { tone: "blush", color: palette.blush, cx: 16, cy: 68, r: 18, depth: 2.8, float: "9s", fall: [200, -22, 6], roam: [0.85, 1.3, 0.9, 75], swap: "var(--maroon)", label: "Design", anchor: [-1, 72], dir: "left" },
  { tone: "peach", color: palette.peach, cx: 18, cy: 17, r: 15, depth: 2, float: "10s", fall: [150, 22, 8], roam: [0.58, 3.3, 1, 65], swap: "var(--navy)", label: "Mobile", anchor: [3, 17], dir: "left" },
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

const clamp = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const rgb = (hex) => `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`;

export default function Circles() {
  const stageRef = useRef(null);
  const fallRefs = useRef([]);
  const colorRefs = useRef([]);

  useEffect(() => {
    const stage = stageRef.current;
    function onMove(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      stage.style.setProperty("--mx", x.toFixed(3));
      stage.style.setProperty("--my", y.toFixed(3));
    }
    window.addEventListener("pointermove", onMove);

    // The fall. Over the first screen of scrolling the circles separate and sink, swaying (the labels
    // fade out). Then they roam the screen the whole way down and, right at the bottom, settle into the
    // little cluster beside the signature in Contact ([data-circle-landing]), at its size.
    //
    // While roaming they also react: they pop when the mouse touches them (or on a click or tap) and
    // grow back, bump each other instead of overlapping (not on phones), swap colour over a section of
    // their own colour, and the nearest one drifts over to a link or button you hover. Each circle has
    // a small spring offset that those push and pull; it always settles back onto the scroll path.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const sections = [...document.querySelectorAll("section[data-tone]")];
    // Each section's current background colour (themes change them), to spot a circle that matches.
    const readFills = () => sections.map((sec) => getComputedStyle(sec, "::before").backgroundColor);
    let fills = readFills();
    const state = circles.map(() => ({ ox: 0, oy: 0, vx: 0, vy: 0, x: 0, y: 0, r: 0, pop: null, color: "" }));
    const mouse = { x: -9999, y: -9999 };
    let curious = null; // { el, index }: a hovered link and the circle drifting to it
    let frame = 0;

    function tick(now) {
      frame = requestAnimationFrame(tick);
      const s = window.scrollY;
      const vh = window.innerHeight;
      stage.style.setProperty("--sp", Math.min(1, s / vh).toFixed(3)); // labels

      // All positions here are on screen (viewport px).
      const vw = root.clientWidth;
      const landing = document.querySelector("[data-circle-landing]")?.getBoundingClientRect();
      const home = stage.getBoundingClientRect();
      const max = Math.max(vh * 2, root.scrollHeight - vh);
      const w = home.width;
      const hero = Math.min(1, s / vh);
      const join = smooth(clamp((s - vh * 0.5) / vh)); // hero fall → roaming the screen
      const gather = smooth(clamp((s - (max - vh * 1.2)) / (vh * 1.2))); // last screen: come together
      const roomy = clamp(vw / 1200) * 0.45 + 0.55; // smaller circles on small screens
      const live = join * (1 - gather); // how much the interactions apply (only while roaming)

      // Where each circle would be from scrolling alone.
      const base = circles.map((c) => {
        const [drop, sway, speed] = c.fall;
        const [lane, offset, pace, size] = c.roam;
        const homeX = home.left + (c.cx / 100) * w;
        const homeY = home.top + (c.cy / 100) * w;
        const own = (c.r / 50) * w; // the circle's diameter in the hero

        // 1. The hero fall: sinking and swaying from its spot behind the portrait.
        const a = {
          x: homeX + Math.sin(hero * speed) * (sway / 100) * w,
          y: homeY + hero * (drop / 100) * w,
          scale: 1 - 0.2 * hero,
        };
        // 2. Roaming: its own height on screen, swinging edge to edge at its own pace.
        const t = (s / vh) * pace + offset;
        // Plus a slow drift and bob over time, so they still float when you stop scrolling.
        const b = {
          x: vw / 2 + Math.sin(t) * (vw / 2 - 30) + Math.sin(now * 0.00035 + offset * 3) * 22,
          y: vh * lane + Math.sin(t * 1.7) * vh * 0.05 + Math.sin(now * 0.0005 + offset * 2) * 16,
          scale: (size * roomy) / own,
        };
        // 3. The end: its place in the cluster beside the signature.
        const l = landing
          ? { x: landing.left + (c.cx / 100) * landing.width, y: landing.top + (c.cy / 100) * landing.width, scale: landing.width / w }
          : b;
        const scale = lerp(lerp(a.scale, b.scale, join), l.scale, gather);
        return {
          homeX,
          homeY,
          x: lerp(lerp(a.x, b.x, join), l.x, gather),
          y: lerp(lerp(a.y, b.y, join), l.y, gather),
          scale,
          r: (own * scale) / 2,
        };
      });

      // Forces on the spring offsets.
      const force = state.map((st, i) => {
        const p = base[i];
        let tx = 0;
        let ty = 0; // where the spring pulls the offset to: home (0, 0) unless curious
        let fx = 0;
        let fy = 0;

        // Curious: drift up beside the hovered link (not over it), at most ~280px off the path.
        if (curious && curious.index === i && live > 0.5) {
          const box = curious.el.getBoundingClientRect();
          const cx = box.left + box.width / 2;
          const cy = box.top + box.height / 2;
          let dx = p.x - cx;
          let dy = p.y - cy;
          const d = Math.hypot(dx, dy) || 1;
          // Just past the link's edge on the circle's side of it.
          const gap = Math.hypot((dx / d) * (box.width / 2), (dy / d) * (box.height / 2)) + p.r + 14;
          tx = cx + (dx / d) * gap - p.x;
          ty = cy + (dy / d) * gap - p.y;
          const far = Math.hypot(tx, ty);
          if (far > 280) {
            tx *= 280 / far;
            ty *= 280 / far;
          }
        }
        fx += (tx - st.ox) * 0.06;
        fy += (ty - st.oy) * 0.06;
        return [fx, fy];
      });

      // Bump: push overlapping circles apart (desktop only; on phones they just roam).
      if (vw >= 768 && live > 0) {
        for (let i = 0; i < state.length; i++) {
          for (let j = i + 1; j < state.length; j++) {
            if (state[i].pop || state[j].pop) continue;
            const dx = base[i].x + state[i].ox - (base[j].x + state[j].ox);
            const dy = base[i].y + state[i].oy - (base[j].y + state[j].oy);
            const d = Math.hypot(dx, dy) || 1;
            const overlap = base[i].r + base[j].r + 10 - d;
            if (overlap > 0) {
              const push = overlap * 0.08 * live;
              force[i][0] += (dx / d) * push;
              force[i][1] += (dy / d) * push;
              force[j][0] -= (dx / d) * push;
              force[j][1] -= (dy / d) * push;
            }
          }
        }
      }

      circles.forEach((c, i) => {
        const el = fallRefs.current[i];
        const dot = colorRefs.current[i];
        if (!el || !dot) return;
        const st = state[i];
        const p = base[i];
        st.vx = (st.vx + force[i][0]) * 0.82;
        st.vy = (st.vy + force[i][1]) * 0.82;
        st.ox += st.vx;
        st.oy += st.vy;
        st.x = p.x + st.ox;
        st.y = p.y + st.oy;
        st.r = p.r;

        // Touched by the mouse while roaming: pop.
        if (st.pop === null && live > 0.3 && Math.hypot(mouse.x - st.x, mouse.y - st.y) < st.r) pop(i, now);

        // Pop: burst and vanish, then grow back a moment later with a little overshoot.
        let popScale = 1;
        let popFade = 1;
        if (st.pop !== null) {
          const dt = now - st.pop;
          if (dt < 160) {
            popScale = 1 + 0.3 * (dt / 160);
            popFade = 1 - dt / 160;
          } else if (dt < 1300) {
            popScale = 0;
            popFade = 0;
          } else if (dt < 1900) {
            const q = (dt - 1300) / 600;
            popScale = 1 + 2.2 * (q - 1) ** 3 + 1.2 * (q - 1) ** 2; // ease out, overshooting a touch
            popFade = Math.min(1, q * 2);
          } else st.pop = null;
        }

        el.style.transform = `translate(${(st.x - p.homeX).toFixed(1)}px, ${(st.y - p.homeY).toFixed(1)}px) scale(${(p.scale * popScale).toFixed(4)})`;
        // See-through while roaming behind the text, solid again in the hero and in the cluster.
        el.style.opacity = (lerp(lerp(1, 0.55, join), 1, gather) * popFade).toFixed(3);

        // Over a section of its own colour, swap to one that stands out, so it never disappears.
        let color = c.color;
        if (gather < 0.5) {
          const under = sections.findIndex((sec) => {
            const box = sec.getBoundingClientRect();
            return st.y >= box.top && st.y <= box.bottom;
          });
          if (under >= 0 && fills[under] === rgb(c.color)) color = c.swap;
        }
        if (color !== st.color) {
          st.color = color;
          dot.style.backgroundColor = color;
        }
      });
    }

    function onPointerMove(e) {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }
    function onPointerLeave() {
      mouse.x = mouse.y = -9999;
    }
    // Pop: the circle itself swells and vanishes (in tick), while a ring in its colour spreads out and
    // a few drops fly off, drawn on a short-lived overlay at the spot.
    function pop(i, now) {
      const st = state[i];
      st.pop = now;
      st.vx = st.vy = 0;
      const burst = document.createElement("div");
      burst.setAttribute("aria-hidden", "true");
      burst.style.cssText = `position:fixed;left:${st.x}px;top:${st.y}px;z-index:40;pointer-events:none;`;
      const r = st.r;
      const ring = document.createElement("div");
      ring.style.cssText = `position:absolute;left:${-r}px;top:${-r}px;width:${r * 2}px;height:${r * 2}px;border-radius:9999px;border:3px solid ${st.color};`;
      burst.append(ring);
      ring.animate(
        [
          { transform: "scale(0.9)", opacity: 1 },
          { transform: "scale(1.7)", opacity: 0 },
        ],
        { duration: 450, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "forwards" }
      );
      const drops = 8;
      for (let k = 0; k < drops; k++) {
        const size = Math.max(7, r * (k % 2 ? 0.22 : 0.32));
        const angle = (k / drops) * Math.PI * 2 + Math.random() * 0.4;
        const reach = r * (1.25 + Math.random() * 0.5);
        const drop = document.createElement("div");
        drop.style.cssText = `position:absolute;left:${-size / 2}px;top:${-size / 2}px;width:${size}px;height:${size}px;border-radius:9999px;background:${st.color};`;
        burst.append(drop);
        drop.animate(
          [
            { transform: "translate(0, 0) scale(1)", opacity: 1 },
            { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px) scale(0.4)`, opacity: 0 },
          ],
          { duration: 550 + Math.random() * 150, easing: "cubic-bezier(0.15, 0.8, 0.3, 1)", fill: "forwards" }
        );
      }
      document.body.append(burst);
      setTimeout(() => burst.remove(), 800);
      retheme(circles[i].tone, st.x, st.y);
    }

    // The popped colour becomes the site's theme (see the html[data-theme] palettes in globals.css),
    // with a soft ripple of the new colour spreading out from the pop. Popping maroon goes back to the
    // original. Kept light on purpose: one small fixed element, no page snapshots (a full-page view
    // transition per pop could crash the tab), and at most one change a second.
    let lastTheme = 0;
    function retheme(tone, x, y) {
      const next = tone === "maroon" ? undefined : tone;
      const now = performance.now();
      if (root.dataset.theme === next || now - lastTheme < 1000) return;
      lastTheme = now;
      if (next) root.dataset.theme = next;
      else delete root.dataset.theme;
      fills = readFills();

      const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const ripple = document.createElement("div");
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.cssText = `position:fixed;left:${x - 50}px;top:${y - 50}px;width:100px;height:100px;border-radius:9999px;background:var(--maroon);z-index:45;pointer-events:none;`;
      document.body.append(ripple);
      ripple
        .animate(
          [
            { transform: "scale(0)", opacity: 0.35 },
            { transform: `scale(${(reach / 50).toFixed(2)})`, opacity: 0 },
          ],
          { duration: 900, easing: "cubic-bezier(0.3, 0.6, 0.2, 1)", fill: "forwards" }
        )
        .finished.finally(() => ripple.remove());
    }

    // Clicks and taps land on the page above the circles, so find a circle under them by position.
    function onPointerDown(e) {
      if (e.target.closest?.("a, button, summary, input, textarea, label")) return;
      for (let i = state.length - 1; i >= 0; i--) {
        const st = state[i];
        if (st.pop === null && st.r > 0 && Math.hypot(e.clientX - st.x, e.clientY - st.y) < st.r) {
          pop(i, performance.now());
          return;
        }
      }
    }
    function onOver(e) {
      const el = e.target.closest?.("main a, main button, main summary");
      if (!el || curious?.el === el) return;
      // The nearest circle gets curious.
      const box = el.getBoundingClientRect();
      let best = -1;
      let bestD = Infinity;
      state.forEach((st, i) => {
        const d = Math.hypot(st.x - (box.left + box.width / 2), st.y - (box.top + box.height / 2));
        if (st.pop === null && d < bestD) {
          bestD = d;
          best = i;
        }
      });
      curious = best >= 0 ? { el, index: best } : null;
    }
    function onOut(e) {
      if (curious && !curious.el.contains(e.relatedTarget)) curious = null;
    }

    if (!still) {
      root.classList.add("circles-fall");
      frame = requestAnimationFrame(tick);
      window.addEventListener("pointermove", onPointerMove);
      document.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("pointerdown", onPointerDown);
      document.addEventListener("pointerover", onOver);
      document.addEventListener("pointerout", onOut);
    }

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(frame);
      root.classList.remove("circles-fall");
    };
  }, []);

  return (
    <div ref={stageRef} className="relative aspect-square w-full" aria-hidden="true">
      {/* Back: the palette circles, peeking out from behind the portrait. */}
      {circles.map((c, i) => (
        <Drift key={c.label} c={c} i={i} fallRef={(el) => (fallRefs.current[i] = el)}>
          <div
            ref={(el) => (colorRefs.current[i] = el)}
            className="circle-pop absolute rounded-full mix-blend-multiply transition-[background-color] duration-500"
            style={{
              left: `${c.cx - c.r}%`,
              top: `${c.cy - c.r}%`,
              width: `${c.r * 2}%`,
              height: `${c.r * 2}%`,
              backgroundColor: c.color,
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

// Cursor parallax, the scroll fall and the idle float. A circle's fall is set from Circles' scroll
// handler through `fallRef`; its label just follows the first part of the fall and fades out fast.
// The portrait has no fall and stays put.
function Drift({ c, i, label = false, fallRef, children }) {
  let fall;
  if (fallRef) fall = { transformOrigin: `${c.cx}% ${c.cy}%` };
  else if (label)
    fall = {
      transform: `translate(calc(sin(calc(var(--sp, 0) * ${c.fall[2]}rad)) * ${c.fall[1]}%), calc(var(--sp, 0) * ${c.fall[0]}%))`,
      opacity: "calc(1 - var(--sp, 0) * 3)",
    };
  return (
    <div
      className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: `translate(calc(var(--mx, 0) * ${c.depth * -9}px), calc(var(--my, 0) * ${c.depth * -9}px))`,
      }}
    >
      <div ref={fallRef} className="absolute inset-0" style={fall}>
        <div className="circle-float absolute inset-0" style={{ "--float": c.float, animationDelay: `-${i * 1.7}s` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
