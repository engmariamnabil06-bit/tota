import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink,
  Layers3, Lightbulb, Sparkles, Target,
} from "lucide-react";
import { projects } from "@/data/projects";
import { findProjectImage } from "@/lib/projectAssets";
import { TECH } from "@/lib/techIcons";

export function generateStaticParams() {
  return projects.filter((project) => !project.comingSoon).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found | Mariam Nabil" };
  const image = await findProjectImage(project.slug, project.image);
  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    ...(project.slug === "lodgy-shenoda"
      ? {
          icons: {
            icon: [
              { url: "/projects/lodgy-icon.svg", type: "image/svg+xml" },
              { url: "/projects/lodgy-icon-32.png", type: "image/png", sizes: "32x32" },
              { url: "/projects/lodgy-icon-16.png", type: "image/png", sizes: "16x16" },
              { url: "/projects/lodgy-icon-512.png", type: "image/png", sizes: "512x512" },
            ],
            apple: [{ url: "/projects/lodgy-icon-180.png", type: "image/png", sizes: "180x180" }],
          },
        }
      : {}),
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")}/projects/${project.slug}` } }
      : {}),
    openGraph: {
      title: `${project.title} — Case Study | Mariam Nabil`,
      description: project.description,
      images: [image ?? "/og-image.png"],
    },
  };
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const published = projects.filter((item) => !item.comingSoon);
  const projectIndex = published.findIndex((item) => item.slug === slug);
  const project = published[projectIndex];
  if (!project) notFound();

  const image = await findProjectImage(project.slug, project.image);
  const previousProject = published[(projectIndex - 1 + published.length) % published.length];
  const nextProject = published[(projectIndex + 1) % published.length];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08070d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-20 h-[34rem] w-[34rem] rounded-full bg-purple-700/[0.13] blur-[150px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-[34rem] h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/[0.08] blur-[150px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_76%)]" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-7 sm:pb-24 sm:pt-7 lg:px-8">
        <nav aria-label="Case study navigation" className="flex items-center justify-between border-b border-white/[0.08] pb-5">
          <Link href="/" className="text-lg font-semibold tracking-[-0.06em] text-white transition hover:text-purple-100 sm:text-xl">Mariam<span className="text-purple-300">.</span></Link>
          <Link href="/#projects" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 text-xs text-white/65 transition hover:border-purple-200/30 hover:text-white sm:px-4 sm:text-sm">
            <ArrowLeft size={14} /> Back to projects
          </Link>
        </nav>

        <header className="relative grid gap-8 pb-10 pt-12 sm:gap-10 sm:pb-14 sm:pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(250px,.75fr)] lg:items-end lg:gap-14 lg:pt-20">
          <div className="min-w-0">
            {project.wordmark && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.wordmark}
                alt={`${project.title} logo`}
                width={130}
                height={44}
                className="mb-6 h-7 w-auto opacity-90 sm:mb-7 sm:h-8"
              />
            )}
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200/70 sm:text-xs">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-200/15 bg-purple-200/[0.055] px-3 py-2"><Sparkles size={12} /> Project case study</span>
              <span className="text-white/25">/</span>
              <span>{String(projectIndex + 1).padStart(2, "0")} of {String(published.length).padStart(2, "0")}</span>
            </div>
            <p className="mt-7 max-w-2xl text-xs font-medium uppercase tracking-[0.16em] text-white/45 sm:text-sm">{project.category}</p>
            <h1 className="mt-3 max-w-4xl break-words text-[clamp(2.6rem,8.5vw,5.8rem)] font-semibold leading-[.98] tracking-[-0.075em]">
              <span className="bg-gradient-to-br from-white via-white to-purple-200/75 bg-clip-text text-transparent">{project.title}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.href && (<a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-purple-200 px-5 text-sm font-semibold text-[#17111f] shadow-[0_10px_35px_rgba(167,139,250,.16)] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200">Visit live project <ArrowUpRight size={16} /></a>)}
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-[1.7rem] border border-purple-200/15 bg-gradient-to-br from-purple-200/[0.09] via-white/[0.035] to-fuchsia-300/[0.045] p-5 shadow-[0_20px_80px_rgba(0,0,0,.18)] backdrop-blur-xl sm:rounded-[2rem] sm:p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full border border-purple-100/10 shadow-[0_0_70px_rgba(167,139,250,.08)]" />
            <div className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.17em] text-purple-100/75"><Layers3 size={15} /> Project snapshot</div>
            <div className="relative mt-6 space-y-4">
              <div className="border-b border-white/[0.08] pb-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">Project type</p>
                <p className="mt-1.5 text-sm font-medium leading-6 text-white/85">{project.label || project.category}</p>
              </div>
              {project.role && <div className="border-b border-white/[0.08] pb-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">My role</p>
                <p className="mt-1.5 text-sm leading-6 text-white/75">{project.role}</p>
              </div>}
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">Project link</p>
                {project.href && (<a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex max-w-full items-center gap-2 break-all text-sm text-purple-100/85 transition hover:text-white">{(project.href ?? "").replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRight size={14} className="shrink-0" /></a>)}
              </div>
            </div>
          </aside>
        </header>

        <section aria-label="Project visual preview" className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-2 shadow-[0_28px_100px_rgba(0,0,0,.32)] sm:rounded-[2rem] sm:p-4 xl:-mx-16 2xl:-mx-24">
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-purple-200/70">The experience</p><p className="mt-1 text-xs text-white/40">A closer look at the project</p></div>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-purple-200/25 bg-purple-200/[0.08] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-purple-100/80 transition hover:border-purple-200/50 hover:text-white"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple-300" /> Open live site <ArrowUpRight size={11} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] text-white/50"><span className="h-1.5 w-1.5 rounded-full bg-purple-300" /> Preview</span>
            )}
          </div>
          {image ? (
            <div className="group relative mx-auto w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt={`${project.title} project screenshot`} className="mx-auto max-h-[720px] w-full rounded-[1.15rem] bg-[#0b0910] object-contain sm:rounded-[1.4rem] xl:max-h-[900px]" />
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto flex w-fit translate-y-2 items-center gap-2 rounded-full bg-purple-200/95 px-4 py-2.5 text-xs font-semibold text-[#17111f] opacity-0 shadow-[0_12px_38px_rgba(167,139,250,.3)] backdrop-blur transition duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:translate-y-0 focus-visible:opacity-100 sm:bottom-6 sm:px-5 sm:py-3 sm:text-sm"
                >
                  Visit live site <ArrowUpRight size={15} />
                </a>
              )}
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 text-center text-xs font-medium text-purple-100/80 transition hover:text-white sm:hidden"
                >
                  The screenshot above is the desktop view, open the live site <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          ) : (
            <div className="relative grid min-h-[260px] overflow-hidden rounded-[1.15rem] border border-dashed border-purple-200/15 bg-[radial-gradient(ellipse_at_50%_45%,rgba(139,92,246,.16),transparent_52%),linear-gradient(135deg,#100c18,#0c0a11)] px-5 py-12 text-center sm:min-h-[390px] sm:rounded-[1.4rem]">
              <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-200/10 sm:h-72 sm:w-72" />
              <div className="relative m-auto max-w-md">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-purple-200/20 bg-purple-200/[0.08] text-purple-100"><Code2 size={22} /></span>
                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200/60">Project screenshot</p>
                <h2 className="mt-2 text-xl font-medium tracking-tight text-white sm:text-2xl">{project.previewTitle}</h2>
                <p className="mt-3 text-xs leading-6 text-white/40">Add an image named <span className="text-purple-100/70">{project.slug}.webp</span> to <span className="text-purple-100/70">public/projects</span> to display your project screenshot here.</p>
              </div>
            </div>
          )}
        </section>

        <section className="mt-14 grid gap-5 sm:mt-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-8">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200/70">01 / Overview</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.055em] text-white sm:text-4xl">About the project</h2>
            <p className="mt-5 text-sm leading-8 text-white/60 sm:text-base">{project.description}</p>
          </div>
          <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-5 sm:rounded-[1.8rem] sm:p-7">
            <div className="flex items-center gap-2 text-purple-200/80"><Target size={17} /><span className="text-[10px] font-semibold uppercase tracking-[0.18em]">The project focus</span></div>
            <h3 className="mt-4 text-xl font-medium tracking-tight text-white sm:text-2xl">The challenge</h3>
            <p className="mt-3 text-sm leading-7 text-white/55">{project.challenge || "The project brings its core idea into a clear and usable digital experience."}</p>
          </div>
        </section>

        {project.role && <section className="mt-5 rounded-[1.6rem] border border-purple-200/15 bg-gradient-to-r from-purple-200/[0.07] to-transparent p-5 sm:rounded-[1.8rem] sm:p-7">
          <div className="flex items-center gap-2 text-purple-200/80"><Code2 size={17} /><span className="text-[10px] font-semibold uppercase tracking-[0.18em]">My contribution</span></div>
          <h2 className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">My role & responsibilities</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-white/60">{project.role}</p>
        </section>}

        {project.solution && <section className="mt-5 rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-5 sm:rounded-[1.8rem] sm:p-7">
          <div className="flex items-center gap-2 text-purple-200/80"><Lightbulb size={17} /><span className="text-[10px] font-semibold uppercase tracking-[0.18em]">The approach</span></div>
          <h2 className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">How I approached it</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-white/60">{project.solution}</p>
        </section>}

        {project.stack && project.stack.length > 0 && <section className="mt-5 rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-5 sm:rounded-[1.8rem] sm:p-7">
          <div className="flex items-center gap-2 text-purple-200/80"><Layers3 size={17} /><span className="text-[10px] font-semibold uppercase tracking-[0.18em]">Tools & technologies</span></div>
          <h2 className="mt-4 text-xl font-medium tracking-tight sm:text-2xl">Technology stack</h2>
          <ul className="mt-7 flex flex-wrap gap-x-1 gap-y-5 sm:mt-8 sm:gap-x-8 sm:gap-y-6">{project.stack.map((item) => {
            const entry = TECH[item.toLowerCase()];
            const logo = entry?.logo;
            const body = (
              <>
                <span className="grid h-12 w-12 place-items-center sm:h-14 sm:w-14">
                  {logo
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={logo} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-contain" />
                    : <span aria-hidden="true" className="grid h-full w-full place-items-center rounded-xl border border-white/[0.12] bg-white/[0.045] text-sm font-semibold text-purple-200/75 sm:text-base">{item.charAt(0)}</span>}
                </span>
                <span className="mt-3 text-xs leading-snug text-white/65 transition-[color,font-weight] duration-150 ease-out group-hover:font-bold group-hover:text-white">{item}</span>
              </>
            );
            return (
              <li key={item}>
                {entry
                  ? <a href={entry.site} target="_blank" rel="noopener noreferrer" aria-label={`${item} (opens in a new tab)`} className="group flex w-[5.5rem] flex-col items-center rounded-2xl p-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-200/60 sm:w-28">{body}</a>
                  : <span className="flex w-[5.5rem] flex-col items-center p-2 text-center sm:w-28">{body}</span>}
              </li>
            );
          })}</ul>
        </section>}

        <section className="mt-16 border-t border-white/[0.08] pt-8 sm:mt-20 sm:pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200/70">Keep exploring</p><h2 className="mt-2 text-2xl font-medium tracking-[-0.05em] sm:text-3xl">More selected work</h2></div>
            <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-medium text-purple-100/75 transition hover:gap-3 hover:text-white">All projects <ArrowUpRight size={14} /></Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link href={`/projects/${previousProject.slug}`} className="group flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-purple-200/25 hover:bg-purple-200/[0.045] sm:p-5">
              <div className="min-w-0"><p className="text-[10px] uppercase tracking-[0.16em] text-white/35">Previous project</p><p className="mt-2 truncate text-sm font-medium text-white/80 transition group-hover:text-white">{previousProject.title}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/55 transition group-hover:border-purple-200/25 group-hover:text-purple-100"><ArrowLeft size={16} /></span>
            </Link>
            <Link href={`/projects/${nextProject.slug}`} className="group flex min-h-24 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-right transition hover:border-purple-200/25 hover:bg-purple-200/[0.045] sm:p-5">
              <div className="min-w-0 flex-1"><p className="text-[10px] uppercase tracking-[0.16em] text-white/35">Next project</p><p className="mt-2 truncate text-sm font-medium text-white/80 transition group-hover:text-white">{nextProject.title}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white/55 transition group-hover:border-purple-200/25 group-hover:text-purple-100"><ArrowRight size={16} /></span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
