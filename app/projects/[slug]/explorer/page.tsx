import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectExplorer from "@/components/Projects/ProjectExplorer";

export function generateStaticParams() {
  return projects.filter((project) => !project.comingSoon).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found | Mariam Nabil" };
  return {
    title: `${project.title} — Project Explorer`,
    description: project.summary,
    robots: { index: false, follow: false },
  };
}

export default async function ProjectExplorerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project || project.comingSoon) notFound();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#08070d] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-20 h-[34rem] w-[34rem] rounded-full bg-purple-700/[0.13] blur-[150px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-[34rem] h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/[0.08] blur-[150px]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_76%)]" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-7 sm:pb-24 sm:pt-7 lg:px-8">
        <nav aria-label="Project explorer navigation" className="flex items-center justify-between border-b border-white/[0.08] pb-5">
          <Link href="/" className="text-lg font-semibold tracking-[-0.06em] text-white transition hover:text-purple-100 sm:text-xl">Mariam<span className="text-purple-300">.</span></Link>
          <div className="flex items-center gap-2">
            <Link href={`/projects/${project.slug}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 text-xs text-white/65 transition hover:border-purple-200/30 hover:text-white sm:px-4 sm:text-sm">
              <span className="sm:hidden">Case study</span>
              <span className="hidden sm:inline">Current case study</span>
            </Link>
            <Link href="/#projects" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 text-xs text-white/65 transition hover:border-purple-200/30 hover:text-white sm:px-4 sm:text-sm">
              <ArrowLeft size={14} /> Projects
            </Link>
          </div>
        </nav>

        <header className="relative pb-8 pt-12 sm:pb-10 sm:pt-16">
          <p className="max-w-2xl text-xs font-medium uppercase tracking-[0.16em] text-white/45 sm:text-sm">{project.category}</p>
          <h1 className="mt-3 max-w-4xl break-words text-[clamp(2.4rem,7.5vw,5rem)] font-semibold leading-[.98] tracking-[-0.075em]">
            <span className="bg-gradient-to-br from-white via-white to-purple-200/75 bg-clip-text text-transparent">{project.title}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-white/35">
            <span>{(project.stack ?? []).join(" · ")}</span>
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 normal-case tracking-normal text-purple-100/70 transition hover:text-white">
                {project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        </header>

        <ProjectExplorer
          project={{
            slug: project.slug,
            title: project.title,
            category: project.category,
            description: project.description,
            summary: project.summary,
            href: project.href,
            label: project.label,
            stack: project.stack ?? [],
            features: project.features ?? [],
            role: project.role,
          }}
        />
      </div>
    </main>
  );
}
