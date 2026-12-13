import { about, experience, profile, projects, roles, services, skills } from "./data";
import Circles from "./components/Circles";
import CopyEmail from "./components/CopyEmail";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import LocalTime from "./components/LocalTime";
import Reveal from "./components/Reveal";

const swatch = {
  maroon: "bg-maroon",
  navy: "bg-navy",
  peach: "bg-peach",
  blush: "bg-blush",
  grey: "bg-grey",
};

const tones = {
  paper: { section: "border-line", gutter: "border-line", label: "text-maroon" },
  maroon: { section: "border-maroon bg-maroon text-paper", gutter: "border-paper/20", label: "text-paper/75" },
  blush: { section: "border-blush bg-blush", gutter: "border-maroon/20", label: "text-maroon" },
  grey: { section: "border-grey bg-grey", gutter: "border-maroon/20", label: "text-maroon" },
};

// A ruled section with a vertical label in the left gutter, like the brand board.
function Section({ id, label, tone = "paper", className = "", children }) {
  const t = tones[tone];
  return (
    <section id={id} className={`scroll-mt-16 border-t ${t.section} ${className}`}>
      <div className="mx-auto grid max-w-6xl md:grid-cols-[4rem_1fr]">
        <div className={`px-5 pt-14 md:border-r md:px-0 md:pt-0 ${t.gutter}`}>
          <div className="md:sticky md:top-16 md:flex md:justify-center md:py-14">
            <span className={`caps side-label ${t.label}`}>{label}</span>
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
      <Header name={profile.name} surname={profile.surname} />

      <main id="top">
        {/* ── Introduction ─────────────────────────────── */}
        <Section label="Introduction" className="border-t-0">
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="caps intro text-muted" style={{ "--delay": "100ms" }}>
                {profile.role}
              </p>
              <h1
                className="intro mt-6 font-serif text-[clamp(3.5rem,9vw,7rem)] font-light leading-[0.95] tracking-[-0.02em]"
                style={{ "--delay": "200ms" }}
              >
                <span className="text-maroon">{profile.name}</span>
                <br />
                <em className="inline-block pl-[0.5em] pt-2 text-[0.58em] text-navy">{profile.surname}</em>
              </h1>
              <p className="intro mt-10 max-w-md text-lg leading-relaxed text-ink/80" style={{ "--delay": "400ms" }}>
                {profile.intro}
              </p>
              <div className="intro mt-10 flex flex-wrap gap-4" style={{ "--delay": "550ms" }}>
                <a
                  href="#projects"
                  className="caps rounded-full bg-maroon px-7 py-4 text-paper transition-colors duration-300 hover:bg-navy"
                >
                  See my projects →
                </a>
                <a
                  href="#contact"
                  className="caps rounded-full border border-maroon px-7 py-4 text-maroon transition-colors duration-300 hover:bg-maroon hover:text-paper"
                >
                  Get in touch
                </a>
              </div>
              <p className="intro mt-14 flex items-center gap-3 text-sm text-muted" style={{ "--delay": "700ms" }}>
                <span className="h-2.5 w-2.5 rounded-full bg-peach" />
                {profile.available} · {profile.location}
              </p>
            </div>

            <div className="mx-auto w-full max-w-[26rem] px-[4.5rem] sm:px-14">
              <Circles />
            </div>
          </div>
        </Section>

        {/* ── About ────────────────────────────────────── */}
        <Section id="about" label="About">
          <Reveal as="p" className="max-w-3xl font-serif text-3xl font-light leading-[1.3] sm:text-[2.6rem]">
            {about.lead.map((part, i) =>
              typeof part === "string" ? part : <em key={i} className="text-maroon">{part.em}</em>
            )}
          </Reveal>

          <div className="mt-16 grid gap-14 md:grid-cols-2">
            <div className="space-y-5 leading-relaxed text-ink/80">
              {about.paragraphs.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 100}>
                  {p}
                </Reveal>
              ))}
              <Reveal delay={200}>
                <a href={profile.resume} className="caps link-line mt-4 inline-block pb-1 text-maroon">
                  Download résumé →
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
        <Section label="What I do" tone="grey">
          <div className="grid md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={i * 120}
                className="border-maroon/20 py-8 first:pt-0 md:border-l md:px-8 md:py-0 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-serif text-3xl italic text-maroon">{["i.", "ii.", "iii."][i]}</span>
                <h3 className="mt-4 font-serif text-2xl">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{service.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 grid gap-8 border-t border-maroon/20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="caps text-maroon">{s.group}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full border border-maroon/25 px-3 py-1 text-sm text-ink/85">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </Section>

        {/* ── Experience ───────────────────────────────── */}
        <Section id="experience" label="Experience">
          <ol className="border-t border-line">
            {experience.map((job, i) => (
              <Reveal
                as="li"
                key={job.company}
                delay={i * 80}
                className="grid gap-4 border-b border-line py-10 md:grid-cols-[11rem_1fr] md:gap-8"
              >
                <div className="space-y-1">
                  <p className="caps text-muted">{job.period}</p>
                  <p className="text-sm text-muted">{job.place}</p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl">{job.role}</h3>
                  <p className="mt-1 font-serif text-lg italic text-maroon">{job.company}</p>
                  <ul className="mt-5 max-w-2xl space-y-2.5">
                    {job.points.map((point) => (
                      <li key={point} className="relative pl-5 leading-relaxed text-ink/80">
                        <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-peach" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </Section>

        {/* ── Projects ─────────────────────────────────── */}
        <Section id="projects" label="Projects">
          <ul className="border-t border-line">
            {projects.map((project, i) => {
              // Only the title and "Visit" are links, so the gallery controls don't navigate away.
              const linkProps = project.href ? { href: project.href, target: "_blank", rel: "noopener noreferrer" } : null;
              return (
                <Reveal as="li" key={project.title} delay={i * 80}>
                  <div className="group relative grid grid-cols-[2rem_1fr] items-start gap-x-4 border-b border-line py-10 sm:grid-cols-[3rem_1fr_auto] md:py-12">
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
                      <p className="caps mt-3 pl-8 text-maroon">
                        {project.kind}
                        <span className="text-muted sm:hidden"> · {project.year}</span>
                      </p>
                      <p className="mt-4 max-w-2xl pl-8 leading-relaxed text-ink/80">{project.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-2 pl-8">
                        {project.tags.map((tag) => (
                          <li key={tag} className="rounded-full bg-paper-deep px-3 py-1 text-sm text-ink/80">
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
                      <span className="font-serif text-sm italic text-muted">{project.year}</span>
                      {linkProps && (
                        <a
                          {...linkProps}
                          className="caps link-line pb-0.5 text-maroon transition-transform duration-500 group-hover:translate-x-1"
                        >
                          Visit ↗
                        </a>
                      )}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className="mt-10">
            <a
              href={profile.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="caps link-line pb-1 text-maroon"
            >
              More on GitHub →
            </a>
          </Reveal>
        </Section>

        {/* ── Skills ───────────────────────────────────── */}
        <Section id="skills" label="Skills">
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
        <Section id="contact" label="Contact" tone="maroon">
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
              <p className="mt-1 text-paper/75">
                It’s <LocalTime timeZone={profile.timeZone} /> here
              </p>
            </div>
            <div className="sm:text-right">
              <p className="font-script text-6xl leading-none text-blush">{profile.name}</p>
            </div>
          </Reveal>
        </Section>
      </main>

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
