import { about, experience, profile, projects, roles, services, skills } from "./data";
import Arrow from "./components/Arrow";
import Circles from "./components/Circles";
import CopyEmail from "./components/CopyEmail";
import Critter from "./components/Critter";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Reveal from "./components/Reveal";
import SectionDot from "./components/SectionDot";

const swatch = {
  maroon: "bg-maroon",
  navy: "bg-navy",
  peach: "bg-peach",
  blush: "bg-blush",
  grey: "bg-grey",
};

// A soft wash of each project's colour, shown behind its row on hover.
const wash = {
  maroon: "bg-maroon/10",
  navy: "bg-navy/10",
  peach: "bg-peach/20",
  blush: "bg-blush/40",
  grey: "bg-grey/50",
};

const tones = {
  paper: { section: "border-line", gutter: "border-line" },
  maroon: { section: "border-maroon text-paper", fill: "var(--maroon)", gutter: "border-paper/20" },
  blush: { section: "border-blush", fill: "var(--blush)", gutter: "border-maroon/20" },
  grey: { section: "border-grey", fill: "var(--grey)", gutter: "border-maroon/20" },
};

// The hero's circle layout in miniature, beside the signature in Contact. The maroon one would vanish on
// the maroon background, so it's a pale ghost instead.
const signatureCircles = [
  { color: "rgb(245 240 235 / 0.16)", cx: 34, cy: 44, r: 34 },
  { color: "var(--grey)", cx: 76, cy: 20, r: 18 },
  { color: "var(--navy)", cx: 74, cy: 58, r: 26 },
  { color: "var(--blush)", cx: 16, cy: 68, r: 18 },
  { color: "var(--peach)", cx: 18, cy: 17, r: 15 },
];

// Turns "**text**" in a string into bold text, like the key phrases on a résumé.
function withBold(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

// A ruled section with a vertical label in the left gutter, like the brand board.
// `dot` is the palette colour of the circle in the side rail that fills in as you read the section.
function Section({ id, label, tone = "paper", dot = "maroon", className = "", children }) {
  const t = tones[tone];
  return (
    <section
      id={id}
      data-tone={tone}
      className={`relative scroll-mt-16 border-t ${t.section} ${t.fill ? "section-fill" : ""} ${className}`}
      style={t.fill ? { "--section-bg": t.fill } : undefined}
    >
      <div className="mx-auto grid max-w-6xl md:grid-cols-[4rem_1fr]">
        <div className={`px-5 pt-14 md:border-r md:px-0 md:pt-0 ${t.gutter}`}>
          <div className="md:sticky md:top-16 md:flex md:flex-col md:items-center md:gap-5 md:py-14">
            <SectionDot color={dot} />
            <span className="caps side-label text-base!" style={{ color: `var(--${dot})` }}>{label}</span>
          </div>
        </div>
        <div className="px-5 pb-20 pt-8 md:px-12 md:py-24">{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header name={profile.name} surname={profile.surname} resume={profile.resume} />

      <main id="top">
        {/* ── Introduction ─────────────────────────────── */}
        <Section label="Introduction" dot="peach" className="border-t-0">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="caps intro text-muted" style={{ "--delay": "100ms" }}>
                {profile.role}
              </p>
              <h1
                className="intro mt-6 font-serif text-[clamp(3.5rem,9vw,7rem)] font-light leading-[0.95] tracking-[-0.02em]"
                style={{ "--delay": "200ms" }}
              >
                <span className="relative isolate inline-block text-[1.3em] font-normal text-maroon">
                  {profile.name}
                  {/* Peach marker stroke behind the lower half of the name. */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[0.04em] -right-[0.08em] bottom-[0.1em] -z-10 h-[0.3em] -rotate-1 rounded-full bg-peach/55"
                  />
                </span>
                <br />
                <em className="inline-block pl-[0.5em] pt-2 text-[0.58em] text-navy">{profile.surname}</em>
              </h1>
              <p
                className="intro mt-10 max-w-lg font-serif text-xl font-light leading-[1.55] text-ink/80 sm:text-[1.4rem]"
                style={{ "--delay": "400ms" }}
              >
                {profile.introLead.map((part, i) =>
                  typeof part === "string" ? (
                    part
                  ) : part.em ? (
                    <em key={i} className="text-maroon">
                      {part.em}
                    </em>
                  ) : (
                    <strong key={i} className="font-normal text-ink">
                      {part.strong}
                    </strong>
                  )
                )}
              </p>
              <div className="intro mt-10 flex flex-wrap gap-3" style={{ "--delay": "550ms" }}>
                <a
                  href="#projects"
                  className="group/btn inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-[0.95rem] font-medium tracking-wide text-paper shadow-[0_10px_25px_-12px_rgba(148,96,106,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy hover:shadow-[0_14px_30px_-12px_rgba(52,71,104,0.8)]"
                >
                  See my projects
                  <Arrow className="text-lg transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-maroon/50 px-7 py-3.5 text-[0.95rem] font-medium tracking-wide text-maroon transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon hover:bg-maroon hover:text-paper"
                >
                  Get in touch
                </a>
              </div>
              <p
                className="intro mt-12 inline-flex items-center gap-3 rounded-full border border-line bg-paper-deep/60 py-2 pl-3 pr-4 text-sm text-ink/75"
                style={{ "--delay": "700ms" }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-peach opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-peach" />
                </span>
                {profile.available}
                <span className="text-muted">·</span>
                <span className="text-muted">{profile.location}</span>
              </p>
            </div>

            <div className="mx-auto w-full max-w-[26rem] px-[4.5rem] sm:px-14">
              <Circles />
            </div>
          </div>
        </Section>

        {/* ── About ────────────────────────────────────── */}
        <Section id="about" label="About" dot="maroon">
          <Reveal as="p" className="max-w-3xl font-serif text-3xl font-light leading-[1.3] sm:text-[2.6rem]">
            {about.lead.map((part, i) =>
              typeof part === "string" ? part : <em key={i} className="text-maroon">{part.em}</em>
            )}
          </Reveal>

          <div className="mt-16 grid gap-14 md:grid-cols-2">
            <div className="space-y-6 text-lg leading-relaxed text-ink/80 sm:text-xl">
              {about.paragraphs.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 100}>
                  {p}
                </Reveal>
              ))}
              <Reveal delay={200}>
                <a
                  href={profile.resume}
                  download="Sayuru_Samarawickrama_Resume.pdf"
                  className="group/cv mt-4 inline-flex items-center gap-3 rounded-full border border-maroon/40 py-2 pl-2 pr-6 text-base font-medium tracking-wide text-maroon transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon hover:bg-maroon hover:text-paper"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-maroon text-paper transition-colors duration-300 group-hover/cv:bg-paper group-hover/cv:text-maroon">
                    {/* Download arrow */}
                    <svg viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover/cv:translate-y-0.5" aria-hidden="true">
                      <path
                        d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  Download resume
                  <span className="text-sm font-normal opacity-60">PDF</span>
                </a>
              </Reveal>
            </div>

            <Reveal delay={150} className="md:pl-10">
              <p className="caps text-muted">Currently</p>
              <dl className="mt-5 border-t border-line">
                {about.currently.map((item) => (
                  <div key={item.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-4">
                    <dt className="font-serif italic text-maroon">{item.label}</dt>
                    <dd className="text-ink/80">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Section>

        {/* ── Services ─────────────────────────────────── */}
        <Section label="What I do" tone="grey" dot="navy">
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={i * 120}
                className="rounded-2xl bg-paper p-8 shadow-[0_12px_30px_-18px_rgba(42,50,71,0.35)]"
              >
                <span className="font-serif text-3xl italic text-maroon">{["i.", "ii.", "iii."][i]}</span>
                <h3 className="mt-4 font-serif text-3xl">{service.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink">{service.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 grid gap-10 border-t border-ink/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="caps text-sm! font-semibold text-ink">{s.group}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full bg-paper px-3.5 py-1.5 text-base text-ink shadow-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </Section>

        {/* ── Experience ───────────────────────────────── */}
        <Section id="experience" label="Experience" dot="peach">
          <ol className="border-t border-line">
            {experience.map((job, i) => (
              <Reveal
                as="li"
                key={job.company}
                delay={i * 80}
                className="grid gap-5 border-b border-line py-10 md:grid-cols-[1fr_14rem] md:gap-8"
              >
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl">{job.role}</h3>
                  <p className="mt-1 font-serif text-lg italic text-maroon">{job.company}</p>
                  <ul className="mt-5 max-w-2xl space-y-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="relative pl-5 leading-relaxed text-ink/80">
                        <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-peach" />
                        {withBold(point)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1 md:pt-1 md:text-right">
                  <p className="font-serif text-xl italic text-ink/80 sm:text-2xl">{job.period}</p>
                  <p className="text-sm text-muted">{job.place}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Section>

        {/* ── Projects ─────────────────────────────────── */}
        <Section id="projects" label="Projects" dot="navy">
          <ul className="border-t border-line">
            {projects.map((project, i) => {
              // Only the title and "Visit" are links, so the gallery controls don't navigate away.
              const linkProps = project.href ? { href: project.href, target: "_blank", rel: "noopener noreferrer" } : null;
              return (
                <Reveal as="li" key={project.title} delay={i * 80}>
                  <div className="group relative isolate grid grid-cols-[2rem_1fr] items-start gap-x-4 border-b border-line py-10 sm:grid-cols-[3rem_1fr_auto] md:py-12">
                    {/* Colour wash: fades in behind the row and grows out from the project's dot. */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-y-2 -left-3 -right-3 -z-10 origin-left scale-x-95 rounded-3xl opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-hover:opacity-100 md:-left-6 md:-right-6 ${wash[project.color]}`}
                    />
                    <span className="pt-3 font-serif text-sm italic text-muted">0{i + 1}</span>

                    <div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`h-4 w-4 shrink-0 rounded-full ${swatch[project.color]} transition-transform duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-hover:scale-[2.2]`}
                        />
                        <h3 className="font-serif text-3xl font-light transition-all duration-500 group-hover:translate-x-2 group-hover:text-maroon sm:text-5xl">
                          {linkProps ? <a {...linkProps}>{project.title}</a> : project.title}
                        </h3>
                      </div>
                      <p className="caps mt-3 pl-8 text-sm! text-maroon">
                        {project.kind}
                        <span className="text-muted sm:hidden"> · {project.year}</span>
                      </p>
                      <p className="mt-5 max-w-2xl pl-8 text-lg leading-relaxed text-ink/80 sm:text-xl">{project.description}</p>
                      <ul className="mt-6 flex flex-wrap gap-2.5 pl-8">
                        {project.tags.map((tag) => (
                          <li key={tag} className="rounded-full bg-paper-deep px-4 py-1.5 text-base text-ink/80">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      {project.images && (
                        <div className="mt-8 sm:pl-8">
                          <Gallery images={project.images} title={project.title} />
                        </div>
                      )}
                    </div>

                    <span className="hidden flex-col items-end gap-3 pt-3 sm:flex">
                      <span className="font-serif text-2xl italic text-ink/70">{project.year}</span>
                      {linkProps && (
                        <a
                          {...linkProps}
                          className="caps link-line inline-flex items-center gap-1.5 pb-0.5 text-maroon transition-transform duration-500 group-hover:translate-x-1"
                        >
                          Visit <Arrow dir="up-right" className="text-[1.4em]" />
                        </a>
                      )}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className="mt-12">
            <a
              href={profile.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/gh inline-flex items-center gap-2.5 rounded-full border border-maroon/50 px-5 py-2.5 text-[0.95rem] font-medium tracking-wide text-maroon transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon hover:bg-maroon hover:text-paper"
            >
              {/* GitHub mark */}
              <svg viewBox="0 0 16 16" className="h-[1.15em] w-[1.15em]" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
              More on GitHub
              <Arrow className="text-lg transition-transform duration-300 group-hover/gh:translate-x-1" />
            </a>
          </Reveal>
        </Section>

        {/* ── Skills ───────────────────────────────────── */}
        <Section id="skills" label="Skills" dot="maroon">
          <ul className="border-t border-line">
            {roles.map((role, i) => (
              <Reveal as="li" key={role.title} delay={i * 80} className="border-b border-line">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-7 [&::-webkit-details-marker]:hidden">
                    <span className="w-8 font-serif text-sm italic text-muted">0{i + 1}</span>
                    <h3 className="flex-1 font-serif text-2xl font-light transition-colors duration-300 group-hover:text-maroon group-open:text-maroon sm:text-4xl">
                      {role.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-maroon/30 text-xl leading-none text-maroon transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <ul className="grid gap-x-10 gap-y-2.5 pb-8 pl-12 sm:grid-cols-2">
                    {role.tools.map((tool) => (
                      <li key={tool} className="relative pl-5 leading-relaxed text-ink/80">
                        <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-peach" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                </details>
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* ── Contact ──────────────────────────────────── */}
        <Section id="contact" label="Contact" tone="maroon" dot="peach">
          <Reveal as="h2" className="max-w-3xl font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[1.02]">
            Got something in mind?{" "}
            <em className="underline decoration-peach decoration-2 underline-offset-[0.15em]">Write to me.</em>
          </Reveal>

          <Reveal delay={120} className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:gap-10">
            <a
              href={`mailto:${profile.email}`}
              className="font-serif text-2xl underline decoration-peach decoration-1 underline-offset-8 transition-colors hover:text-blush sm:text-4xl"
            >
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </Reveal>

          <Reveal delay={200} className="mt-20 grid gap-10 border-t border-paper/20 pt-10 sm:grid-cols-3">
            <div>
              <p className="caps text-paper/70">Elsewhere</p>
              <ul className="mt-4 space-y-2">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-line pb-0.5">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="caps text-paper/70">Based in</p>
              <p className="mt-4">{profile.location}</p>
            </div>
            <div className="flex items-center gap-5 sm:justify-end">
              {/* The hero's circles, small, popping back in one by one: the page closes on the shapes it opened with. */}
              <span aria-hidden="true" data-circle-landing className="relative size-24 shrink-0">
                {signatureCircles.map((c, i) => (
                  <span
                    key={i}
                    className={`sig-circle absolute rounded-full ${i === 0 ? "sig-ghost" : ""}`}
                    style={{
                      left: `${c.cx - c.r}%`,
                      top: `${c.cy - c.r}%`,
                      width: `${c.r * 2}%`,
                      height: `${c.r * 2}%`,
                      background: c.color,
                      "--d": `${250 + i * 130}ms`,
                    }}
                  />
                ))}
              </span>
              <p className="font-script text-6xl leading-none text-blush">{profile.name}</p>
            </div>
          </Reveal>
        </Section>
      </main>

      <Critter />

      <footer className="bg-navy text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:pl-28 md:pr-12">
          <p className="caps text-paper/70">
            Designed &amp; built by{" "}
            <span className="text-peach">
              {profile.name} {profile.surname}
            </span>
          </p>
          <p className="caps text-paper/50">© 2026</p>
        </div>
      </footer>
    </>
  );
}
