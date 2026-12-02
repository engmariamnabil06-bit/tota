
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  BrainCircuit,
  GraduationCap,
  Palette,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { projects, type PortfolioProject } from "@/data/projects";
import SectionTitle from "@/components/ui/SectionTitle";

const visuals = {
  space: {
    Icon: Atom,
    className: "project-visual--space",
    stamp: "SPACE TWIN",
  },
  learning: {
    Icon: GraduationCap,
    className: "project-visual--learning",
    stamp: "LEARNING PATHS",
  },
  mind: {
    Icon: BrainCircuit,
    className: "project-visual--mind",
    stamp: "YOUR DIGITAL TWIN",
  },
  creative: {
    Icon: Palette,
    className: "project-visual--creative",
    stamp: "CREATIVE PORTFOLIO",
  },
};

function ProjectVisual({
  project,
  index,
  featured,
  imagePath,
}: {
  project: PortfolioProject;
  index: number;
  featured: boolean;
  imagePath?: string;
}) {
  const [imageReady, setImageReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const visual = visuals[project.accent];
  const Icon = visual.Icon;

  const image =
    imagePath ?? project.image ?? `/projects/${project.slug}.webp`;

  return (
    <div
      className={`project-visual ${visual.className} ${
        featured ? "project-visual--featured" : ""
      } ${imageReady ? "project-visual--with-image" : ""}`}
    >
      <div className="project-visual__grid" aria-hidden="true" />

      {!imageFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${project.title} project screenshot`}
          loading="lazy"
          onLoad={() => setImageReady(true)}
          onError={() => setImageFailed(true)}
          className={`project-real-image ${imageReady ? "is-ready" : ""}`}
        />
      )}

      {!imageReady && (
        <div
          className="project-browser-mock"
          aria-label={`Visual preview for ${project.title}`}
        >
          <div className="project-browser-mock__bar">
            <div className="project-browser-mock__dots">
              <i />
              <i />
              <i />
            </div>

            <div className="project-browser-mock__address">
              {project.href.replace("https://", "")}
            </div>

            <span className="project-browser-mock__window">↗</span>
          </div>

          <div className="project-browser-mock__page">
            <div className="project-browser-mock__nav">
              <span className="project-browser-mock__brand">
                <Icon size={13} />
                {visual.stamp}
              </span>

              <span className="project-browser-mock__menu">
                ABOUT&nbsp;&nbsp; EXPLORE&nbsp;&nbsp; CONTACT
              </span>
            </div>

            <div className="project-browser-mock__hero">
              <div className="project-browser-mock__copy">
                <span className="project-browser-mock__eyebrow">
                  {project.previewSubtitle}
                </span>

                <h4>{project.previewTitle}</h4>

                <span className="project-browser-mock__cta">
                  Explore experience ↗
                </span>
              </div>

              <div
                className="project-browser-mock__art"
                aria-hidden="true"
              >
                <span className="project-browser-mock__ring project-browser-mock__ring--outer" />
                <span className="project-browser-mock__ring project-browser-mock__ring--inner" />

                <span className="project-browser-mock__art-core">
                  <Icon strokeWidth={1.2} />
                </span>
              </div>
            </div>

            <div className="project-browser-mock__cards">
              {project.previewCards.map((card) => (
                <div key={card} className="project-browser-mock__mini">
                  <span className="project-browser-mock__mini-icon">
                    <CheckCircle2 size={10} />
                  </span>

                  <span>{card}</span>
                  <i />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <span className="project-visual__stamp">{visual.stamp}</span>

      <span className="project-visual__index">
        0{index + 1}
      </span>

      {featured && (
        <span className="project-featured-tag">
          <Sparkles size={12} />
          NASA team project
        </span>
      )}
    </div>
  );
}

export default function Projects({
  imagePaths = {},
}: {
  imagePaths?: Record<string, string>;
}) {
  return (
    <section
      id="projects"
      data-companion-section="Projects"
      className="relative isolate overflow-hidden bg-[#05010d] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-purple-700/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/[0.06] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="04"
          badge="Selected work"
          title="Projects"
          description="A closer look at the digital experiences I have built — explore the live work, the ideas behind it, and the technologies that bring each project to life."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:gap-7">
          {projects.map((project, index) => {
            const featured = index === 0;

            return (
              <article
                key={project.title}
                className={`project-card group min-w-0 overflow-hidden rounded-[1.65rem] border bg-white/[0.025] sm:rounded-[2rem] ${
                  featured
                    ? "border-purple-200/25 sm:col-span-2"
                    : "border-white/10 hover:border-purple-200/20"
                }`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open the ${project.title} case study`}
                  className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-purple-200"
                >
                  <ProjectVisual
                    project={project}
                    index={index}
                    featured={featured}
                    imagePath={imagePaths[project.slug]}
                  />
                </Link>

                <div className="p-5 sm:p-6 lg:p-7">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/65 sm:text-[11px]">
                      {project.category}
                    </span>

                    {featured && (
                      <span className="text-[10px] uppercase tracking-[0.14em] text-purple-200/65 sm:text-[11px]">
                        {project.label}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-2xl font-medium tracking-[-0.04em] text-white transition-colors group-hover:text-purple-100 sm:text-3xl">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55 sm:text-[15px]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-auto">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-purple-200/25 bg-purple-200/[0.07] px-4 text-sm font-medium text-purple-50 transition hover:-translate-y-0.5 hover:bg-purple-200/[0.14] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200"
                      >
                        Explore case study
                        <ArrowUpRight size={15} />
                      </Link>

                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-purple-100 px-5 text-sm font-semibold text-[#17111f] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200"
                      >
                        Live preview
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
