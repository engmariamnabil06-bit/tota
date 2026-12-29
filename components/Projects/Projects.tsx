"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { projects, type PortfolioProject } from "@/data/projects";
import SectionTitle from "@/components/ui/SectionTitle";
import { useCallback, useEffect, useRef, useState } from "react";

function FilmCard({
  project,
  index,
  imagePath,
}: {
  project: PortfolioProject;
  index: number;
  imagePath?: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const image = imagePath ?? project.image ?? `/projects/${project.slug}.webp`;

  if (project.comingSoon) {
    return (
      <div className="film-card group snap-start" draggable={false}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/projects/${project.slug}-mark.svg`} alt="" aria-hidden="true" className="film-card__shot" draggable={false} />
        <span className="film-card__scrim" aria-hidden="true" />
        <span className="film-card__meta">
          <span className="film-card__name">{project.title}</span>
          <span className="film-card__cat">Coming soon</span>
          <span className="film-card__cta">{project.teaser}</span>
        </span>
      </div>
    );
  }

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`Open the ${project.title} case study`}
      className="film-card group snap-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200"
      draggable={false}
    >
      {imageFailed ? (
        <span className={`film-card__fallback film-card__fallback--${project.accent}`} aria-hidden="true">
          {project.title}
        </span>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" aria-hidden="true" className="film-card__bleed" draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`${project.title} project screenshot`}
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onError={() => setImageFailed(true)}
            className="film-card__shot"
          />
        </>
      )}

      <span className="film-card__scrim" aria-hidden="true" />

      <span className="film-card__meta">
        <span className="film-card__name">{project.title}</span>
        <span className="film-card__cat">{project.category}</span>
        <span className="film-card__cta">
          Read the case study <ArrowUpRight size={14} />
        </span>
      </span>
    </Link>
  );
}

export default function Projects({
  imagePaths = {},
}: {
  imagePaths?: Record<string, string>;
}) {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [nav, setNav] = useState({ stop: 0, stops: 1, first: 0, visible: 1 });
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const measure = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const cards = Array.from(strip.querySelectorAll<HTMLElement>(".film-card"));
    if (!cards.length) return;
    const gap = parseFloat(getComputedStyle(strip).columnGap || "0") || 0;
    const width = cards[0].offsetWidth + gap;
    const max = Math.max(0, strip.scrollWidth - strip.clientWidth);
    const stops = Math.max(1, Math.round(max / width) + 1);
    const stop = Math.max(0, Math.min(stops - 1, Math.round(strip.scrollLeft / width)));
    const first = Math.max(0, Math.min(cards.length - 1, Math.round(strip.scrollLeft / width)));
    const visible = Math.max(1, Math.round(strip.clientWidth / width));
    setNav((prev) =>
      prev.stop === stop && prev.stops === stops && prev.first === first && prev.visible === visible
        ? prev
        : { stop, stops, first, visible },
    );
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    measure();
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    strip.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      strip.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [measure]);

  const stepWidth = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return 0;
    const card = strip.querySelector<HTMLElement>(".film-card");
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(strip).columnGap || "0") || 0;
    return card.offsetWidth + gap;
  }, []);

  const step = useCallback((direction: 1 | -1) => {
    const strip = stripRef.current;
    const width = stepWidth();
    if (!strip || !width) return;
    strip.scrollBy({ left: direction * width, behavior: "smooth" });
  }, [stepWidth]);

  const goToStop = useCallback((index: number) => {
    const strip = stripRef.current;
    const width = stepWidth();
    if (!strip || !width) return;
    strip.scrollTo({ left: index * width, behavior: "smooth" });
  }, [stepWidth]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const strip = stripRef.current;
    if (!strip || event.pointerType === "touch") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragState.current = { active: true, startX: event.clientX, startScroll: strip.scrollLeft, moved: false };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const strip = stripRef.current;
    if (!strip || !dragState.current.active) return;
    const delta = event.clientX - dragState.current.startX;
    if (Math.abs(delta) > 6) {
      dragState.current.moved = true;
      strip.scrollLeft = dragState.current.startScroll - delta;
    }
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    const strip = stripRef.current;
    const width = stepWidth();
    if (strip && width) {
      strip.scrollTo({ left: Math.round(strip.scrollLeft / width) * width, behavior: "smooth" });
    }
  };

  const suppressClick = (event: React.MouseEvent) => {
    if (dragState.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      dragState.current.moved = false;
    }
  };

  const arrows = (
    <div className="film-arrows">
      <button
        type="button"
        onClick={() => step(-1)}
        disabled={nav.stop <= 0}
        aria-label="Show the previous project"
        className="film-arrow"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        disabled={nav.stop >= nav.stops - 1}
        aria-label="Show the next project"
        className="film-arrow"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );

  return (
    <section
      id="projects"
      data-companion-section="Projects"
      className="relative isolate overflow-hidden bg-[#05010d] py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/[0.06] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <SectionTitle
            number="03"
            badge="Selected work"
            title="Projects"
            description="A closer look at the digital experiences I have built — explore the live work, the ideas behind it, and the technologies that bring each project to life."
          />

          <div className="absolute right-0 top-2 hidden sm:block">{arrows}</div>
        </div>

        <div className="relative mt-6 sm:mt-8">
          <div
            ref={stripRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Projects"
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={suppressClick}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
              if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
            }}
            className="film-strip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200/60"
          >
            {projects.map((project, index) => (
              <FilmCard key={project.slug} project={project} index={index} imagePath={imagePaths[project.slug]} />
            ))}
          </div>

          <div className="film-controls">
            <div className="film-dots" role="tablist" aria-label="Scroll through the projects">
              {Array.from({ length: nav.stops }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={index === nav.stop}
                  aria-label={`Scroll to projects position ${index + 1} of ${nav.stops}`}
                  onClick={() => goToStop(index)}
                  className={`film-dot ${index === nav.stop ? "is-active" : ""}`}
                />
              ))}
            </div>

            <div className="film-meta">
              <span className="film-count" aria-hidden="true">
                {String(nav.first + 1).padStart(2, "0")}
                <i>/</i>
                {String(projects.length).padStart(2, "0")}
              </span>

              <div className="sm:hidden">{arrows}</div>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {`Projects ${nav.first + 1} to ${Math.min(projects.length, nav.first + nav.visible)} of ${projects.length}, showing ${projects[nav.first]?.title ?? ""}`}
          </p>
        </div>
      </div>
    </section>
  );
}
