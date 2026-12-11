"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { TECH_LOGOS } from "@/lib/techIcons";
import { ArrowUpRight, Check, Code2, Layers3, Play } from "lucide-react";

export type ExplorerProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  summary: string;
  label: string;
  href?: string;
  stack: string[];
  features: string[];
  role?: string;
};

const TABS = [
  { id: "info", label: "Info" },
  { id: "preview", label: "Preview" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function SectionLabel({ icon: Icon, children }: { icon: IconType; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-purple-200/80">
      <Icon size={16} aria-hidden="true" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{children}</span>
    </div>
  );
}

function PreviewFrame({ url, title }: { url: string; title: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState<{ width: number; scaled: boolean }>({ width: 0, scaled: false });

  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;
    const measure = () => {
      const width = element.clientWidth;
      setBox({ width, scaled: width < 900 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const designWidth = 1280;
  const designHeight = 900;
  const measured = box.width > 0;
  const scale = box.scaled && measured ? box.width / designWidth : 1;
  const height = box.scaled && measured ? Math.round(designHeight * scale) : 640;

  return (
    <div ref={wrapRef} className="relative w-full overflow-hidden bg-[#0b0910]" style={{ height }}>
      <iframe
        src={url}
        title={title}
        style={
          box.scaled && measured
            ? { width: designWidth, height: designHeight, border: 0, zoom: scale }
            : { width: "100%", height: 640, border: 0 }
        }
      />
    </div>
  );
}

export default function ProjectExplorer({ project }: { project: ExplorerProject }) {
  const [tab, setTab] = useState<TabId>("info");
  const previewUrl = project.href ?? "";

  return (
    <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.025] p-2.5 shadow-[0_28px_100px_rgba(0,0,0,.32)] sm:rounded-[2rem] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 px-1.5 pb-3 sm:px-2">
        <div
          role="tablist"
          aria-label="Project sections"
          className="inline-flex gap-1 rounded-full border border-white/10 bg-black/30 p-1"
        >
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`panel-${item.id}`}
                id={`tab-${item.id}`}
                onClick={() => setTab(item.id)}
                className={`min-h-9 rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition sm:text-xs ${
                  active
                    ? "bg-purple-200 text-[#17111f] shadow-[0_8px_24px_rgba(167,139,250,.22)]"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="px-1 text-[10px] uppercase tracking-[0.16em] text-white/30">{project.category}</p>
      </div>

      {tab === "info" && (
        <div
          role="tabpanel"
          id="panel-info"
          aria-labelledby="tab-info"
          className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(250px,.85fr)]"
        >
          <div className="min-w-0 space-y-4">
            <div className="rounded-[1.3rem] border border-white/[0.08] bg-black/20 p-5 sm:p-6">
              <SectionLabel icon={Layers3}>About this project</SectionLabel>
              <p className="mt-3 text-sm leading-7 text-white/65 sm:text-[15px]">{project.description}</p>
              {project.role && (
                <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-7 text-white/50">
                  <span className="text-white/70">My role: </span>{project.role}
                </p>
              )}
            </div>

            {project.stack.length > 0 && (
            <div className="rounded-[1.3rem] border border-white/[0.08] bg-black/20 p-5 sm:p-6">
              <SectionLabel icon={Code2}>Technologies</SectionLabel>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {project.stack.map((name) => {
                  const logo = TECH_LOGOS[name.toLowerCase()];
                  return (
                    <div
                      key={name}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.09] bg-white/[0.035] px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-purple-200/30 hover:bg-purple-200/[0.06]"
                    >
                      {logo
                        // eslint-disable-next-line @next/next/no-img-element
                        ? <img src={logo} alt="" aria-hidden="true" loading="lazy" className="h-5 w-5 shrink-0 object-contain" />
                        : <Code2 size={18} className="shrink-0 text-purple-200/60" aria-hidden="true" />}
                      <span className="text-sm font-medium text-white/80">{name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {project.features.length > 0 && (
              <div className="rounded-[1.3rem] border border-white/[0.08] bg-black/20 p-5 sm:p-6">
                <SectionLabel icon={Check}>Features</SectionLabel>
                <ul className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-7 text-white/60">
                      <span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-purple-200/20 bg-purple-200/[0.08] text-purple-100">
                        <Check size={11} aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-purple-200 px-5 text-sm font-semibold text-[#17111f] shadow-[0_10px_35px_rgba(167,139,250,.16)] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Visit Project <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      )}

      {tab === "preview" && (
        <div role="tabpanel" id="panel-preview" aria-labelledby="tab-preview">
          <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#0b0910]">
            <div className="flex items-center gap-2 border-b border-white/10 bg-black/40 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="ml-2 truncate rounded-md border border-white/[0.07] bg-black/40 px-2 py-0.5 font-mono text-[10px] text-white/35">
                {previewUrl.replace(/^https?:\/\//, "")}
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-purple-200/20 bg-purple-200/[0.07] px-2.5 py-0.5 text-[9px] uppercase tracking-[0.14em] text-purple-100/70">
                <Play size={9} /> Live
              </span>
            </div>
            {previewUrl ? (
              <PreviewFrame url={previewUrl} title={`${project.title} live preview`} />
            ) : (
              <p className="p-8 text-center text-sm text-white/40">This project has no live link yet.</p>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="text-[11px] text-white/35">Some sites block embedding. On phones this shows the desktop view scaled down; open it in a new tab for the real thing.</p>
            {previewUrl && (
              <a href={previewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-medium text-purple-100/75 transition hover:gap-3 hover:text-white">
                Open in a new tab <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
