"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header({ name, surname }) {
  const [active, setActive] = useState("");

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

  return (
    <header className="sticky top-0 z-50 bg-maroon text-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-0">
        <a href="#top" className="group flex items-center gap-3 md:w-16 md:justify-center">
          {/* Two overlapping circles: the mark */}
          <span className="relative h-6 w-9" aria-hidden="true">
            <span className="absolute left-0 top-0 h-6 w-6 rounded-full bg-blush transition-transform duration-500 group-hover:-translate-x-0.5" />
            <span className="absolute right-0 top-0 h-6 w-6 rounded-full bg-navy/85 transition-transform duration-500 group-hover:translate-x-0.5" />
          </span>
          <span className="hidden font-serif text-lg sm:inline md:hidden">
            {name} <em>{surname}</em>
          </span>
        </a>

        <span className="hidden flex-1 pl-12 font-serif text-lg md:block">
          {name} <em>{surname}</em>
        </span>

        <nav>
          <ul className="flex items-center gap-5 sm:gap-8">
            {links.map(({ id, label }) => (
              <li key={id} className={id === "experience" ? "hidden sm:block" : ""}>
                <a
                  href={`#${id}`}
                  className={`caps relative py-1 transition-colors duration-300 ${
                    active === id ? "text-paper" : "text-paper/75 hover:text-paper"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-peach transition-all duration-500 ${
                      active === id ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
