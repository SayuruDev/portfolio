"use client";

import { useEffect, useRef, useState } from "react";

// `short`: links hidden on small phones to keep the bar from crowding.
const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience", short: true },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills", short: true },
  { id: "contact", label: "Contact" },
];

export default function Header({ name, surname, resume }) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Once the page scrolls, the bar tightens up and gets a soft shadow.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The highlight behind the active link is one pill that slides from link to link.
  const listRef = useRef(null);
  const [pill, setPill] = useState(null);
  useEffect(() => {
    const place = () => {
      const item = listRef.current?.querySelector(`a[href="#${active}"]`)?.parentElement;
      // Hidden links (the short ones on small screens) have no width: no pill then.
      setPill(item && item.offsetWidth ? { left: item.offsetLeft, width: item.offsetWidth } : null);
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, scrolled]);

  return (
    <header
      className={`sticky top-0 z-50 bg-maroon text-paper transition-shadow duration-500 ${
        scrolled ? "shadow-[0_8px_24px_-16px_rgba(42,50,71,0.55)]" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 transition-[height] duration-500 md:px-0 md:pr-6 ${
          scrolled ? "h-14" : "h-[4.25rem]"
        }`}
      >
        {/* Mark + name: back to the top */}
        <a href="#top" className="group flex items-center gap-3 md:w-16 md:justify-center" aria-label="Back to top">
          <span className="relative h-6 w-9" aria-hidden="true">
            <span className="absolute left-0 top-0 h-6 w-6 rounded-full bg-blush transition-transform duration-500 group-hover:-translate-x-0.5" />
            <span className="absolute right-0 top-0 h-6 w-6 rounded-full bg-navy/85 transition-transform duration-500 group-hover:translate-x-0.5" />
          </span>
          <span className="hidden font-serif text-lg sm:inline md:hidden">
            {name} <em>{surname}</em>
          </span>
        </a>

        <div className="hidden flex-1 pl-10 md:block">
          <a href="#top" className="font-serif text-xl transition-opacity duration-300 hover:opacity-80">
            {name} <em className="text-paper/80">{surname}</em>
          </a>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          <ul ref={listRef} className="relative flex items-center gap-0.5 sm:gap-1">
            <li
              aria-hidden="true"
              className="pointer-events-none absolute top-0 h-full rounded-full bg-paper/15 transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
            />
            {links.map(({ id, label, short }) => {
              const on = active === id;
              return (
                <li key={id} className={`relative ${short ? "hidden lg:block" : ""}`}>
                  <a
                    href={`#${id}`}
                    aria-current={on ? "true" : undefined}
                    className={`block rounded-full px-2.5 py-1.5 text-[0.88rem] font-medium tracking-wide transition-colors duration-300 sm:px-3 sm:text-[0.92rem] ${
                      on ? "text-paper" : "text-paper/75 hover:bg-paper/10 hover:text-paper"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {resume && (
            <a
              href={resume}
              download="Sayuru_Samarawickrama_Resume.pdf"
              className="ml-1 hidden items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.9rem] font-semibold text-maroon transition-colors duration-300 hover:bg-paper/85 sm:inline-flex"
            >
              <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Resume
            </a>
          )}
        </nav>
      </div>    </header>
  );
}
