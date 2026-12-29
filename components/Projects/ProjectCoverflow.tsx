"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/data/projects";
import SectionTitle from "@/components/ui/SectionTitle";

const ACCENTS: Record<string, string> = {
  space: "from-violet-400/45 via-purple-500/25 to-fuchsia-400/25",
  learning: "from-sky-400/40 via-violet-500/25 to-purple-400/20",
  mind: "from-fuchsia-400/40 via-purple-500/25 to-violet-400/20",
  creative: "from-amber-300/35 via-fuchsia-400/25 to-purple-500/20",
};

const GLOWS: Record<string, string> = {
  space: "shadow-[0_0_60px_rgba(139,92,246,.35)]",
  learning: "shadow-[0_0_60px_rgba(99,179,255,.28)]",
  mind: "shadow-[0_0_60px_rgba(232,121,249,.28)]",
  creative: "shadow-[0_0_60px_rgba(251,191,36,.22)]",
};

/** Two-letter monogram from the project name. Not a logo: a typographic stand-in. */
function monogram(title: string) {
  const words = title.split(/[\s·]+/).filter(Boolean);
  const first = words[0] ?? "";
  const capitals = first.match(/[A-Z]/g);
  if (capitals && capitals.length > 1) {
    return (capitals[0] + capitals[1]).toUpperCase();
  }
  if (words.length > 1) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return first.slice(0, 2).toUpperCase();
}

type CircleCfg = { mark?: boolean; src?: string; position?: string; zoom?: number; zoomOrigin?: string; filter?: string };

/**
 * Per-project crop for the circle artwork. The Clone Ur Self screenshot is a
 * near-white page, so it is cropped into its own pink heading and lifted in
 * contrast, otherwise it reads as an empty circle at this size.
 */
const CIRCLE: Record<string, CircleCfg> = {
  astroquest: { src: "/projects/astroquest-circle.png" },
  "ai-learning-guide": { src: "/projects/ai-learning-guide-circle.svg", mark: true },
  "clone-ur-self": { src: "/projects/clone-ur-self-mark.svg", mark: true },
  "lodgy-shenoda": { src: "/projects/lodgy-shenoda-circle.png" },
  souqna: { src: "/projects/souqna-circle.svg", mark: true },
  luxresto: { src: "/projects/luxresto-circle.svg", mark: true },
  recalldose: { src: "/projects/recalldose-circle.png" },
  edukova: { src: "/projects/edukova-mark.svg", mark: true },
};

function CircleArt({
  project,
  src,
  isActive,
  glow,
  accent,
}: {
  project: { slug: string; title: string };
  src: string;
  isActive: boolean;
  glow: string;
  accent: string;
}) {
  const [failed, setFailed] = useState(false);
  const cfg = CIRCLE[project.slug] ?? {};

  return (
    <span
      className={`relative grid h-[140px] w-[140px] place-items-center overflow-hidden rounded-full border bg-gradient-to-br transition duration-500 sm:h-[190px] sm:w-[190px] lg:h-[248px] lg:w-[248px] ${
        isActive ? `border-purple-200/45 ${glow}` : "border-white/10"
      } ${accent}`}
    >
      {failed ? (
        <span
          aria-hidden="true"
          className={`relative font-semibold tracking-[-0.04em] text-white/90 ${isActive ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}
        >
          {monogram(project.title)}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cfg.src ?? src}
          alt=""
          aria-hidden="true"
          draggable={false}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${isActive ? "opacity-100" : "opacity-80"}`}
          style={{
            objectPosition: cfg.position ?? "50% 50%",
            filter: cfg.filter,
            transform: cfg.zoom ? `scale(${cfg.zoom})` : undefined,
            transformOrigin: cfg.zoomOrigin ?? "50% 50%",
          }}
        />
      )}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
      {!cfg.mark && <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#0b0716]/70 via-transparent to-transparent transition ${
          isActive ? "opacity-100" : "opacity-90"
        }`}
      />}
    </span>
  );
}

export default function ProjectCoverflow({ imagePaths = {} }: { imagePaths?: Record<string, string> }) {
  const [active, setActive] = useState(0);

  const step = useCallback((direction: 1 | -1) => {
    setActive((current) => (current + direction + projects.length) % projects.length);
  }, []);

  return (
    <section
      id="projects"
      data-companion-section="Projects"
      className="relative isolate overflow-hidden bg-[#05010d] py-20 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="03"
          badge="Selected work"
          title="Projects"
          description="A closer look at the digital experiences I have built — explore the live work, the ideas behind it, and the technologies that bring each project to life."
        />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
            if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
          }}
          className="relative mt-10 select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-purple-200/60 sm:mt-14"
        >
          <div className="relative h-[380px] sm:h-[470px] lg:h-[560px]">
            {projects.map((project, index) => {
              let offset = index - active;
              const half = projects.length / 2;
              if (offset > half) offset -= projects.length;
              if (offset < -half) offset += projects.length;
              const distance = Math.abs(offset);
              const isActive = offset === 0;
              const scale = [1, 0.52, 0.38, 0.26][Math.min(distance, 3)];
              const opacity = [1, 0.72, 0.42, 0][Math.min(distance, 3)];
              const accent = ACCENTS[project.accent] ?? ACCENTS.space;
              const glow = GLOWS[project.accent] ?? GLOWS.space;

              const face = (
                <>
                  <span className="relative inline-flex overflow-hidden rounded-full">
                    <CircleArt
                      project={project}
                      src={imagePaths[project.slug] ?? `/projects/${project.slug}.webp`}
                      isActive={isActive}
                      glow={glow}
                      accent={accent}
                    />
                    {isActive && !project.comingSoon && (
                      <span
                        data-visit-overlay=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[31%] items-center justify-center bg-[#7C3AED] opacity-100 transition-opacity duration-300 ease-out motion-reduce:transition-none sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                      >
                        <span className="translate-y-0 text-[10px] font-bold uppercase tracking-[0.1em] text-white opacity-100 transition duration-300 ease-out motion-reduce:transition-none sm:translate-y-2 sm:opacity-0 sm:delay-75 sm:text-[11px] sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100 lg:text-xs">
                          Visit Project
                        </span>
                      </span>
                    )}
                    {isActive && project.comingSoon && (
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[24%] items-center justify-center bg-[#7C3AED] transition-opacity duration-300 ease-out motion-reduce:transition-none sm:flex sm:opacity-0 sm:group-hover:opacity-100">
                        <span className="inline-flex translate-y-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white opacity-100 transition duration-300 ease-out motion-reduce:transition-none sm:translate-y-2 sm:opacity-0 sm:delay-75 sm:text-[11px] sm:group-hover:translate-y-0 sm:group-hover:opacity-100 lg:text-xs">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/80" />
                          Coming soon
                        </span>
                      </span>
                    )}
                  </span>

                  <span className={`mt-5 block text-center text-sm font-medium tracking-[-0.01em] transition sm:text-base ${isActive ? "text-white" : "invisible"}`}>
                    {project.title}
                  </span>
                  <span className={`mt-1.5 flex min-h-[19px] justify-center ${isActive ? "" : "invisible"}`}>
                    {project.comingSoon ? (
                      <>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED] px-2.5 py-[3px] text-[9px] font-bold uppercase tracking-[0.12em] text-white sm:hidden">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/80" />
                          Coming soon
                        </span>
                        <span className="hidden text-center text-[10px] uppercase tracking-[0.16em] text-white/35 sm:block">{project.category}</span>
                      </>
                    ) : (
                      <span className="block text-center text-[10px] uppercase tracking-[0.16em] text-white/35">{project.category}</span>
                    )}
                  </span>
                  <span className={`mt-1.5 block min-h-[32px] max-w-[15rem] text-center text-[10.5px] leading-[1.5] text-white/45 ${isActive ? "" : "invisible"}`}>
                    {project.comingSoon ? project.teaser : ""}
                    {project.comingSoon && project.teaserNote && (
                      <>
                        <br />
                        <span className="text-white/30">{project.teaserNote}</span>
                      </>
                    )}
                  </span>

                </>
              );

              return (
                <div
                  key={project.slug}
                  className="absolute left-1/2 top-1/2 h-[278px] w-[190px] sm:h-[336px] sm:w-[210px] lg:h-[382px] lg:w-[250px]"
                  style={{
                    transform: `translate(-50%, -50%) translateX(calc(${offset} * 88%)) scale(${scale})`,
                    opacity,
                    zIndex: 20 - distance,
                    pointerEvents: distance > 1 ? "none" : "auto",
                    transition: "transform .55s cubic-bezier(.16,1,.3,1), opacity .45s ease",
                  }}
                  aria-hidden={distance > 2}
                >
                  {isActive && !project.comingSoon ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open the ${project.title} case study`}
                      className="group flex flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200"
                    >
                      {face}
                    </Link>
                  ) : isActive ? (
                    <div className="group flex cursor-default flex-col items-center">{face}</div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Bring ${project.title} forward`}
                      className="group flex w-full flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200"
                    >
                      {face}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-30 hidden items-center justify-between sm:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Show the previous project"
              className="film-arrow pointer-events-auto"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Show the next project"
              className="film-arrow pointer-events-auto"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="film-controls mt-6">
          <div className="film-dots" role="tablist" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show ${project.title}`}
                onClick={() => setActive(index)}
                className={`film-dot ${index === active ? "is-active" : ""}`}
              />
            ))}
          </div>

          <div className="film-meta">
            <div className="flex gap-2.5 sm:hidden">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Show the previous project"
                className="film-arrow"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Show the next project"
                className="film-arrow"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <span className="film-count" aria-hidden="true">
              {String(active + 1).padStart(2, "0")}
              <i>/</i>
              {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] text-white/30 sm:hidden">
          Tap a project to bring it forward. The published ones open on a second tap.
        </p>
        <p className="sr-only" aria-live="polite">
          {`Project ${active + 1} of ${projects.length}: ${projects[active]?.title ?? ""}`}
        </p>
      </div>
    </section>
  );
}
