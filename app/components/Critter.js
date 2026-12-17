"use client";

import { useEffect, useRef } from "react";

// A little pink creature in the bottom-right corner. It pops up and waves hello, breathes and blinks,
// fidgets now and then, bounces when you scroll fast and gets hungry if nothing's been popped for a
// while. Every time a circle pops, a bite of it flies into its mouth and it chomps, with happy eyes,
// rosy cheeks and a heart.
// Circles.js announces each pop with a "circlepop" event: { x, y, color }.

// The darker circles (maroon, navy) are lightened on the creature so its face stays easy to see.
// Where the babies sit, in the order they arrive.
const babySlots = [
  { left: "-50%", width: "46%", from: "167%", shuffle: "1s", pace: "6s" },
  { left: "-96%", width: "42%", from: "298%", shuffle: "2.4s", pace: "7s" },
  { left: "-140%", width: "44%", from: "382%", shuffle: "0.5s", pace: "6.5s" },
  { left: "-182%", width: "40%", from: "530%", shuffle: "3.1s", pace: "7.5s" },
];

const lighter = { "#94606a": "#b48f96", "#344768": "#6b7c9b" };

export default function Critter() {
  const ref = useRef(null);

  useEffect(() => {
    const critter = ref.current;
    if (!critter) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let happy = 0;
    let bites = 0;

    function eat(tint) {
      // It takes on the colour of what it just ate.
      if (tint) critter.style.setProperty("--critter", lighter[tint.toLowerCase()] || tint);
      // Restart the chomp even if it's still eating the last one.
      critter.classList.remove("is-eating");
      void critter.getBoundingClientRect();
      critter.classList.add("is-eating", "is-happy");
      clearTimeout(happy);
      happy = setTimeout(() => critter.classList.remove("is-eating", "is-happy"), 1700);
      // It grows a little with every bubble. Every fifth makes it burst: it swells, explodes, reforms
      // at its normal size and starts growing again, while tiny creatures rain down like confetti. Each
      // burst brings one more baby, up to four.
      bites++;
      if (bites % 5 === 0) return burst();
      critter.style.setProperty("--grow", (1 + (bites % 5) * 0.1).toFixed(2));
    }

    const bursting = [];
    function addBaby() {
      critter.querySelector(".critter-baby:not(.is-here)")?.classList.add("is-here");
    }
    function burst() {
      critter.style.setProperty("--grow", "1.5");
      if (still) {
        critter.style.setProperty("--grow", "1");
        addBaby();
        return;
      }
      critter.classList.add("is-bursting");
      bursting.push(
        setTimeout(() => {
          const box = critter.querySelector(".critter-lean").getBoundingClientRect();
          const color = getComputedStyle(critter).getPropertyValue("--critter").trim() || "#b48f96";
          explode(box.left + box.width / 2, box.top + box.height * 0.55, box.width / 2, color);
          critter.classList.remove("is-bursting");
          critter.classList.add("is-reforming", "is-happy");
          addBaby();
          critter.style.setProperty("--grow", "1");
          confetti();
        }, 750),
        setTimeout(() => critter.classList.remove("is-reforming"), 1500),
        setTimeout(() => critter.classList.remove("is-happy"), 2600)
      );
    }

    // The explosion: a flash, a ring and a splash of drops in its colour.
    function explode(x, y, r, color) {
      const layer = document.createElement("div");
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:45;pointer-events:none;`;
      const flash = document.createElement("div");
      flash.style.cssText = `position:absolute;left:${-r}px;top:${-r}px;width:${r * 2}px;height:${r * 2}px;border-radius:9999px;background:#fff;`;
      layer.append(flash);
      flash.animate([{ transform: "scale(0.6)", opacity: 0.9 }, { transform: "scale(1.8)", opacity: 0 }], { duration: 400, easing: "ease-out", fill: "forwards" });
      for (const [scale, width, delay] of [[2.4, 5, 0], [3.4, 3, 90]]) {
        const ring = document.createElement("div");
        ring.style.cssText = `position:absolute;left:${-r}px;top:${-r}px;width:${r * 2}px;height:${r * 2}px;border-radius:9999px;border:${width}px solid ${color};`;
        layer.append(ring);
        ring.animate([{ transform: "scale(0.7)", opacity: 1 }, { transform: `scale(${scale})`, opacity: 0 }], { duration: 650, delay, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "both" });
      }
      const drops = 16;
      for (let k = 0; k < drops; k++) {
        const size = r * (0.18 + Math.random() * 0.22);
        const angle = (k / drops) * Math.PI * 2 + Math.random() * 0.3;
        const reach = r * (2 + Math.random() * 1.6);
        const drop = document.createElement("div");
        drop.style.cssText = `position:absolute;left:${-size / 2}px;top:${-size / 2}px;width:${size}px;height:${size}px;border-radius:9999px;background:${color};`;
        layer.append(drop);
        drop.animate(
          [
            { transform: "translate(0, 0) scale(1)", opacity: 1 },
            { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach + r * 0.8}px) scale(0.3)`, opacity: 0 },
          ],
          { duration: 700 + Math.random() * 300, easing: "cubic-bezier(0.15, 0.8, 0.4, 1)", fill: "forwards" }
        );
      }
      document.body.append(layer);
      setTimeout(() => layer.remove(), 1200);
    }

    // Confetti: small flat circles in the hero's colours, drifting down the screen and swaying
    // side to side, see-through like the roaming circles.
    function confetti() {
      const colors = ["#94606a", "#344768", "#dfa390", "#dbc1c1", "#d4d0cb"];
      const layer = document.createElement("div");
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText = "position:fixed;inset:0;z-index:55;pointer-events:none;overflow:hidden;";
      const h = window.innerHeight;
      const count = window.innerWidth < 640 ? 26 : 50;
      let longest = 0;
      for (let k = 0; k < count; k++) {
        const size = 8 + Math.random() ** 1.5 * 26;
        const dot = document.createElement("div");
        dot.style.cssText = `position:absolute;left:${Math.random() * 100}%;top:${-size - 10}px;width:${size}px;height:${size}px;border-radius:9999px;background:${colors[k % colors.length]};mix-blend-mode:multiply;`;
        layer.append(dot);
        const sway = 20 + Math.random() * 40;
        const side = Math.random() < 0.5 ? -1 : 1;
        const fade = 0.55 + Math.random() * 0.35;
        const duration = 3200 + Math.random() * 2300;
        const delay = Math.random() * 1200;
        longest = Math.max(longest, duration + delay);
        dot.animate(
          [
            { transform: "translate(0, 0)", opacity: 0, easing: "ease-in-out" },
            { transform: `translate(${side * sway}px, ${h * 0.25}px)`, opacity: fade, offset: 0.25, easing: "ease-in-out" },
            { transform: `translate(${-side * sway}px, ${h * 0.5}px)`, opacity: fade, offset: 0.5, easing: "ease-in-out" },
            { transform: `translate(${side * sway}px, ${h * 0.75}px)`, opacity: fade, offset: 0.75, easing: "ease-in-out" },
            { transform: `translate(0, ${h + size + 20}px)`, opacity: fade * 0.6 },
          ],
          { duration, delay, easing: "linear", fill: "both" }
        );
      }
      document.body.append(layer);
      setTimeout(() => layer.remove(), longest + 200);
    }

    function onPop(e) {
      const { x, y, color, tint } = e.detail || {};
      const box = critter.getBoundingClientRect();
      // The mouth, in the drawing below, sits at about (50%, 74%) of the creature.
      const mx = box.left + box.width * 0.5;
      const my = box.top + box.height * 0.74;
      if (still || x === undefined) return eat(tint);

      const size = 16;
      const bite = document.createElement("div");
      bite.setAttribute("aria-hidden", "true");
      bite.style.cssText = `position:fixed;left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px;border-radius:9999px;background:${color};z-index:41;pointer-events:none;`;
      document.body.append(bite);
      const dx = mx - x;
      const dy = my - y;
      // An arc: up a little first, then down into the mouth, shrinking as it goes in.
      const lift = Math.min(160, Math.abs(dx) * 0.25 + 60);
      bite
        .animate(
          [
            { transform: "translate(0, 0) scale(1)" },
            { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - lift}px) scale(1.1)`, offset: 0.45 },
            { transform: `translate(${dx}px, ${dy}px) scale(0.35)` },
          ],
          { duration: 650, easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)", fill: "forwards" }
        )
        .finished.then(() => {
          bite.remove();
          eat(tint);
        }, () => bite.remove());
      // Mouth opens wide while the bite is on its way.
      critter.classList.add("is-hungry");
      setTimeout(() => critter.classList.remove("is-hungry"), 650);
    }

    window.addEventListener("circlepop", onPop);
    if (still) {
      return () => {
        window.removeEventListener("circlepop", onPop);
        clearTimeout(happy);
      };
    }

    // Little acts, played by CSS through data-act (see globals.css): the hello wave, fidgets
    // (hop, tilt, wiggle, yawn) and the hungry look-around with a tummy rumble.
    let actTimer = 0;
    let acting = false;
    function act(name, ms) {
      delete critter.dataset.act;
      void critter.getBoundingClientRect();
      critter.dataset.act = name;
      // The babies copy the bouncy ones, one after another, a beat later.
      if (["hop", "boop", "excited", "wiggle", "wave"].includes(name)) {
        critter.querySelectorAll(".critter-baby.is-here").forEach((baby, i) => {
          setTimeout(() => {
            baby.classList.remove("is-hopping");
            void baby.getBoundingClientRect();
            baby.classList.add("is-hopping");
            setTimeout(() => baby.classList.remove("is-hopping"), 800);
          }, 220 + i * 140);
        });
      }
      acting = true;
      clearTimeout(actTimer);
      actTimer = setTimeout(() => {
        delete critter.dataset.act;
        acting = false;
      }, ms);
    }

    // Hello: it pops up from the bottom of the screen (CSS), then waves with happy eyes.
    const hello = setTimeout(() => {
      act("wave", 1700);
      critter.classList.add("is-happy");
      clearTimeout(happy);
      happy = setTimeout(() => critter.classList.remove("is-happy"), 1700);
    }, 1900);

    // Every 7–13 seconds it does something on its own. If nothing has been popped for 25 seconds it
    // gets hungry instead (up to three times, until the next pop).
    const fidgets = [
      ["hop", 800],
      ["tilt", 1600],
      ["wiggle", 900],
      ["yawn", 2200],
    ];
    let last = "";
    let lastPop = performance.now();
    let hungerShown = 0;
    let fidgetTimer = 0;
    function schedule(ms = 7000 + Math.random() * 6000) {
      clearTimeout(fidgetTimer);
      fidgetTimer = setTimeout(fidget, ms);
    }
    function fidget() {
      if (document.hidden || acting || asleep || critter.classList.contains("is-eating")) return schedule(2000);
      if (performance.now() - lastPop > 25000 && hungerShown < 3) {
        hungerShown++;
        act("hungry", 2600);
      } else {
        const options = fidgets.filter(([name]) => name !== last);
        const [name, ms] = options[Math.floor(Math.random() * options.length)];
        last = name;
        act(name, ms);
      }
      schedule();
    }
    schedule(9000);
    function onFed() {
      lastPop = performance.now();
      hungerShown = 0;
      // Eating takes over from whatever it was doing.
      clearTimeout(actTimer);
      delete critter.dataset.act;
      acting = false;
    }
    window.addEventListener("circlepop", onFed);

    // Scrolling: it squishes and bounces as if carried along, more the faster you scroll.
    const carry = critter.querySelector(".critter-carry");
    let lastY = window.scrollY;
    let lastT = performance.now();
    let target = 0;
    let value = 0;
    let speed = 0;
    let frame = 0;
    function settle() {
      target *= 0.9;
      speed = (speed + (target - value) * 0.22) * 0.8;
      value += speed;
      const k = Math.max(-0.18, Math.min(0.18, value));
      const s = Math.abs(k);
      carry.style.transform = `translateY(${(-k * 70).toFixed(2)}%) scale(${(1 + s * 0.8).toFixed(3)}, ${(1 - s * 0.9).toFixed(3)})`;
      if (Math.abs(target) + Math.abs(value) + Math.abs(speed) > 0.002) frame = requestAnimationFrame(settle);
      else {
        carry.style.transform = "";
        frame = 0;
      }
    }
    function onScroll() {
      const now = performance.now();
      const v = (window.scrollY - lastY) / Math.max(16, now - lastT); // px per ms
      lastY = window.scrollY;
      lastT = now;
      // Gentle scrolling barely moves it; fast flicks give a real bounce.
      const push = Math.sign(v) * Math.max(0, Math.abs(v) - 0.4) * 0.09;
      if (Math.abs(push) > Math.abs(target)) target = Math.max(-0.18, Math.min(0.18, push));
      if (!frame) frame = requestAnimationFrame(settle);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    // Petting: hovering it closes its eyes happily, cheeks go rosy, and it leans into the cursor.
    // A click or tap boops it: a squish and a giggly bounce.
    const lean = critter.querySelector(".critter-lean");
    function onPetMove(e) {
      const box = lean.getBoundingClientRect();
      const side = (e.clientX - (box.left + box.width / 2)) / (box.width / 2);
      critter.classList.add("is-petted");
      lean.style.setProperty("--lean", `${(Math.max(-1, Math.min(1, side)) * 10).toFixed(1)}deg`);
    }
    function onPetLeave() {
      critter.classList.remove("is-petted");
      lean.style.setProperty("--lean", "0deg");
    }
    function onBoop() {
      act("boop", 900);
      critter.classList.add("is-happy");
      clearTimeout(happy);
      happy = setTimeout(() => critter.classList.remove("is-happy"), 900);
    }
    lean.addEventListener("pointermove", onPetMove);
    lean.addEventListener("pointerleave", onPetLeave);
    lean.addEventListener("click", onBoop);

    // Outfits by section, and excitement on reaching Contact: a couple of bounces and pointing up
    // at your email.
    const outfits = ["experience", "projects", "contact"]
      .map((id) => [id, document.getElementById(id)])
      .filter(([, el]) => el);
    let outfit = "";
    function dress() {
      const mid = window.innerHeight / 2;
      // Once Projects has scrolled past, it's time for Contact: the letter comes out and it gets excited.
      const projects = document.getElementById("projects")?.getBoundingClientRect();
      let next = projects && projects.bottom < mid ? "contact" : "";
      if (!next) {
        for (const [id, el] of outfits) {
          const box = el.getBoundingClientRect();
          if (box.top <= mid && box.bottom >= mid) next = id;
        }
      }
      if (next === outfit) return;
      outfit = next;
      if (next) critter.dataset.outfit = next;
      else delete critter.dataset.outfit;
      if (next === "contact" && !asleep) {
        act("excited", 2400);
        critter.classList.add("is-happy");
        clearTimeout(happy);
        happy = setTimeout(() => critter.classList.remove("is-happy"), 2400);
      }
    }
    let dressing = 0;
    function onDressScroll() {
      if (!dressing) dressing = requestAnimationFrame(() => {
        dressing = 0;
        dress();
      });
    }
    window.addEventListener("scroll", onDressScroll, { passive: true });

    // Sleep: after 10 seconds with no mouse, scrolling, clicks or keys, it closes its eyes and dozes
    // (floating z's). Anything you do wakes it with a startled blink.
    let asleep = false;
    let lastActive = performance.now();
    let waking = 0;
    const wakers = ["pointermove", "pointerdown", "keydown", "scroll", "wheel", "touchstart", "circlepop"];
    function onActive() {
      lastActive = performance.now();
      if (!asleep) return;
      asleep = false;
      critter.classList.remove("is-asleep");
      critter.classList.add("is-waking");
      clearTimeout(waking);
      waking = setTimeout(() => critter.classList.remove("is-waking"), 700);
    }
    for (const type of wakers) window.addEventListener(type, onActive, { passive: true });
    const napCheck = setInterval(() => {
      if (asleep || document.hidden || critter.classList.contains("is-eating")) return;
      if (performance.now() - lastActive < 10000) return;
      asleep = true;
      clearTimeout(actTimer);
      delete critter.dataset.act;
      acting = false;
      critter.classList.add("is-asleep");
    }, 500);
    dress();

    return () => {
      window.removeEventListener("circlepop", onPop);
      window.removeEventListener("circlepop", onFed);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(happy);
      bursting.forEach(clearTimeout);
      clearTimeout(actTimer);
      clearTimeout(hello);
      clearTimeout(fidgetTimer);
      clearInterval(napCheck);
      clearTimeout(waking);
      for (const type of wakers) window.removeEventListener(type, onActive);
      lean.removeEventListener("pointermove", onPetMove);
      lean.removeEventListener("pointerleave", onPetLeave);
      lean.removeEventListener("click", onBoop);
      window.removeEventListener("scroll", onDressScroll);
      cancelAnimationFrame(dressing);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="critter pointer-events-none fixed bottom-3 right-3 z-40 w-[4.5rem] sm:bottom-5 sm:right-5 sm:w-24"
    >
      {/* The z's that float up while it sleeps. */}
      <span className="critter-zzz absolute -top-3 right-0 font-serif italic leading-none">
        <span>z</span>
        <span>z</span>
        <span>z</span>
      </span>
      {/* The heart that floats up after each bite. */}
      <svg viewBox="0 0 24 24" className="critter-heart absolute -top-2 left-1/2 w-5">
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.3 5c2.1 0 3.6 1.2 4.4 2.6h2.6C14.1 6.2 15.6 5 17.7 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z" fill="#f27f93" />
      </svg>
      {/* Layers, outside in: scroll squish (carry), little acts (act), then breathing and munching. */}
      <div className="critter-carry">
      {/* The babies: one more flies out with every fifth bubble, up to four, and they sit in a row to
          its left, copying its moods and hops. */}
      {babySlots.map((slot, i) => (
        <Baby key={i} {...slot} />
      ))}
      <div className="critter-lean">
      <div className="critter-act">
      <svg viewBox="0 0 120 112" className="critter-body block w-full overflow-visible">
        {/* Shadow */}
        <ellipse cx="60" cy="107" rx="38" ry="4" className="critter-shadow" />
        {/* Tummy rumble lines, shown when it's hungry */}
        <g className="critter-rumble critter-line" fill="none" strokeWidth="2.5" strokeLinecap="round">
          <path d="M3 80Q-2 87 3 94" />
          <path d="M-4 77Q-10 87 -4 97" />
          <path d="M117 80Q122 87 117 94" />
          <path d="M124 77Q130 87 124 97" />
        </g>
        {/* Arms and feet, tucked behind the body */}
        <g className="critter-arm-l">
          <ellipse cx="13" cy="70" rx="9" ry="7" transform="rotate(-25 13 70)" className="critter-limb critter-line" strokeWidth="3" />
        </g>
        <g className="critter-arm-r">
          <ellipse cx="107" cy="70" rx="9" ry="7" transform="rotate(25 107 70)" className="critter-limb critter-line" strokeWidth="3" />
        </g>
        <ellipse cx="42" cy="100" rx="11" ry="7" className="critter-limb critter-line" strokeWidth="3" />
        <ellipse cx="78" cy="100" rx="11" ry="7" className="critter-limb critter-line" strokeWidth="3" />
        {/* Body */}
        <path
          d="M60 10C94 10 110 38 110 64C110 88 92 100 60 100C28 100 10 88 10 64C10 38 26 10 60 10Z"
          className="critter-skin critter-line"
          strokeWidth="3"
        />
        {/* The waving arm: drawn in front of the body so it shows when raised (only during the wave) */}
        <g className="critter-arm-wave">
          <ellipse cx="104" cy="70" rx="10" ry="7" transform="rotate(25 104 70)" className="critter-limb critter-line" strokeWidth="3" />
        </g>
        {/* The pointing arm, in front too: up at your email when it gets excited in Contact */}
        <g className="critter-arm-point">
          <ellipse cx="16" cy="70" rx="10" ry="7" transform="rotate(-25 16 70)" className="critter-limb critter-line" strokeWidth="3" />
        </g>
        {/* Shine */}
        <ellipse cx="34" cy="28" rx="7" ry="4.5" transform="rotate(-30 34 28)" fill="#fff" opacity="0.85" />
        <circle cx="45" cy="21" r="2.6" fill="#fff" opacity="0.85" />
        {/* Cheeks */}
        <g className="critter-cheeks">
          <ellipse cx="29" cy="72" rx="9" ry="5" />
          <ellipse cx="91" cy="72" rx="9" ry="5" />
        </g>
        {/* Eyes: open (with a blink), and happy arcs while eating. They look around when hungry. */}
        <g className="critter-look">
        <g className="critter-eyes">
          <ellipse cx="40" cy="58" rx="7" ry="8" className="critter-ink" />
          <ellipse cx="80" cy="58" rx="7" ry="8" className="critter-ink" />
          <circle cx="42.5" cy="54.5" r="2.6" fill="#fff" />
          <circle cx="82.5" cy="54.5" r="2.6" fill="#fff" />
        </g>
        <g className="critter-happy critter-line" fill="none" strokeWidth="3.5" strokeLinecap="round">
          <path d="M32 60Q40 50 48 60" />
          <path d="M72 60Q80 50 88 60" />
        </g>
        </g>
        {/* Mouth: an open smile with a tongue; it opens wide and chomps */}
        <g className="critter-mouth">
          <clipPath id="critter-mouth-clip">
            <path d="M48 72Q54 75 60 72Q66 75 72 72Q71 90 60 90Q49 90 48 72Z" />
          </clipPath>
          <path d="M48 72Q54 75 60 72Q66 75 72 72Q71 90 60 90Q49 90 48 72Z" className="critter-mouth-in" />
          <ellipse cx="60" cy="89" rx="9" ry="6" className="critter-tongue" clipPath="url(#critter-mouth-clip)" />
          <path
            d="M48 72Q54 75 60 72Q66 75 72 72Q71 90 60 90Q49 90 48 72Z"
            fill="none"
            className="critter-line"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </g>
        {/* Outfits by section: glasses in Experience, a hard hat in Projects, a letter in Contact */}
        <g className="critter-gear critter-gear-glasses critter-line" strokeWidth="3" strokeLinecap="round">
          <circle cx="40" cy="58" r="12.5" fill="#fff" fillOpacity="0.22" />
          <circle cx="80" cy="58" r="12.5" fill="#fff" fillOpacity="0.22" />
          <path d="M52.5 56Q60 51 67.5 56" fill="none" />
          <path d="M27.5 55L16 50M92.5 55L104 50" fill="none" />
        </g>
        <g className="critter-gear critter-gear-hat critter-line" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          {/* Dome */}
          <path d="M27 28C25 6 41 -1 60 -1C79 -1 95 6 93 28Z" fill="#f6c432" />
          {/* Side ridges and a shine */}
          <path d="M42 3Q36 13 37 27M78 3Q84 13 83 27" fill="none" strokeWidth="2.2" />
          <path d="M33 13Q36 7 42 5" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.5" />
          {/* Raised centre ridge */}
          <rect x="54" y="-3" width="12" height="30" rx="5" fill="#e9ad18" />
          {/* Brim, with a longer peak at the front */}
          <path d="M12 29Q12 25 22 25H98Q108 25 108 29Q108 34 98 34H22Q12 34 12 29Z" fill="#f6c432" />
          <path d="M36 34Q60 42 84 34" fill="#e9ad18" />
        </g>
        <g className="critter-gear critter-gear-letter">
        <g className="critter-line" strokeWidth="2.5" strokeLinejoin="round" transform="rotate(-12 104 86)">
          <rect x="91" y="77" width="27" height="19" rx="2.5" fill="#fff" />
          <path d="M91 78.5L104.5 89L118 78.5" fill="none" />
          <circle cx="104.5" cy="89" r="3" fill="#e2566f" stroke="none" />
        </g>
        </g>
      </svg>
      </div>
      </div>
      </div>
    </div>
  );
}

// One baby: a smaller, rounder copy with a tuft, big eyes and a "w" smile. `left` and `width` place it
// (as a share of the parent's width), `from` is how far it flies in from the parent, and `shuffle` and
// `pace` set its own little side-to-side shuffle so they don't move in lockstep.
function Baby({ left, width, from, shuffle, pace }) {
  return (
    <div
      className="critter-baby"
      style={{ left, width, "--from": from, "--shuffle-delay": shuffle, "--shuffle-pace": pace }}
    >
      <div className="critter-baby-shuffle">
        <svg viewBox="0 0 120 112" className="critter-baby-body block w-full overflow-visible">
          <ellipse cx="60" cy="107" rx="34" ry="4" className="critter-shadow" />
          <ellipse cx="16" cy="72" rx="9" ry="7" transform="rotate(-25 16 72)" className="critter-limb critter-line" strokeWidth="4" />
          <ellipse cx="104" cy="72" rx="9" ry="7" transform="rotate(25 104 72)" className="critter-limb critter-line" strokeWidth="4" />
          <ellipse cx="44" cy="101" rx="11" ry="7" className="critter-limb critter-line" strokeWidth="4" />
          <ellipse cx="76" cy="101" rx="11" ry="7" className="critter-limb critter-line" strokeWidth="4" />
          <path
            d="M60 18C92 18 106 44 106 68C106 90 89 101 60 101C31 101 14 90 14 68C14 44 28 18 60 18Z"
            className="critter-skin critter-line"
            strokeWidth="4"
          />
          <ellipse cx="38" cy="36" rx="7" ry="4.5" transform="rotate(-30 38 36)" fill="#fff" opacity="0.85" />
          {/* A little tuft on top */}
          <path d="M56 19Q57 9 64 8Q60 13 63 19" className="critter-skin critter-line" strokeWidth="3.5" strokeLinejoin="round" />
          <g className="critter-cheeks">
            <ellipse cx="30" cy="76" rx="9" ry="5" />
            <ellipse cx="90" cy="76" rx="9" ry="5" />
          </g>
          <g className="critter-eyes">
            <ellipse cx="42" cy="63" rx="9" ry="10" className="critter-ink" />
            <ellipse cx="78" cy="63" rx="9" ry="10" className="critter-ink" />
            <circle cx="45" cy="58.5" r="3.4" fill="#fff" />
            <circle cx="81" cy="58.5" r="3.4" fill="#fff" />
          </g>
          <g className="critter-happy critter-line" fill="none" strokeWidth="4.5" strokeLinecap="round">
            <path d="M33 65Q42 54 51 65" />
            <path d="M69 65Q78 54 87 65" />
          </g>
          {/* A small "w" smile */}
          <path d="M50 79Q55 85 60 79Q65 85 70 79" fill="none" className="critter-line" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
