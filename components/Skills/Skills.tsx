"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { skillGroups } from "@/data/skills";
import SectionTitle from "@/components/ui/SectionTitle";

type SkillCategory = "All technologies" | (typeof skillGroups)[number]["title"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All technologies");
  const categories: SkillCategory[] = ["All technologies", ...skillGroups.map((group) => group.title)];
  const visibleSkills = useMemo(() => skillGroups
    .filter((group) => activeCategory === "All technologies" || group.title === activeCategory)
    .flatMap((group) => group.skills.map((skill) => ({ ...skill, group: group.title }))), [activeCategory]);

  return (
    <section id="skills" data-companion-section="Technologies" className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-14 h-96 w-96 rounded-full bg-purple-700/[0.10] blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-fuchsia-600/[0.06] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          number="02"
          badge="My toolkit"
          title="Technologies I Use"
          description="A clear look at the technologies I use to build complete, responsive web experiences — from the interface to the server and data layer."
        />

        <div className="mt-10 rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] p-4 shadow-[0_25px_80px_rgba(0,0,0,.18)] backdrop-blur-xl sm:mt-12 sm:rounded-[2rem] sm:p-6 lg:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-purple-200/65">
                <Layers3 size={15} /> Technology map
              </div>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.05em] text-white sm:text-3xl">My development stack</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">Explore each part of my workflow. Choose a category to focus on the tools used there.</p>
            </div>
            <div className="grid grid-cols-2 gap-2 min-[520px]:grid-cols-4 lg:flex lg:shrink-0 lg:items-center">
              <div className="rounded-xl border border-white/[0.07] bg-black/20 px-4 py-2.5">
                <span className="block text-xl font-semibold tracking-tight text-white">{skillGroups.reduce((sum, group) => sum + group.skills.length, 0)}</span>
                <span className="text-[10px] uppercase tracking-[0.13em] text-white/40">Technologies</span>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-black/20 px-4 py-2.5">
                <span className="block text-xl font-semibold tracking-tight text-white">{skillGroups.length}</span>
                <span className="text-[10px] uppercase tracking-[0.13em] text-white/40">Categories</span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]" role="tablist" aria-label="Filter technologies by category">
            {categories.map((category) => {
              const selected = activeCategory === category;
              const count = category === "All technologies"
                ? skillGroups.reduce((sum, group) => sum + group.skills.length, 0)
                : skillGroups.find((group) => group.title === category)?.skills.length ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-xs font-medium transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-200 ${selected ? "border-purple-200/35 bg-purple-200 text-[#17111f] shadow-[0_5px_24px_rgba(168,85,247,.18)]" : "border-white/10 bg-black/20 text-white/55 hover:border-purple-200/25 hover:bg-purple-200/[0.07] hover:text-white"}`}
                >
                  {category}
                  <span className={`rounded-full px-1.5 py-0.5 text-[9px] ${selected ? "bg-black/10 text-[#17111f]/75" : "bg-white/[0.07] text-white/45"}`}>{count}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -7 }}
              transition={{ duration: 0.22 }}
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
            >
              {visibleSkills.map(({ name, description, icon: Icon, color, group }, index) => (
                <motion.article
                  key={`${group}-${name}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.025 }}
                  whileHover={{ y: -5 }}
                  className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/[0.075] bg-[#100d17]/80 p-4 transition-colors duration-300 hover:border-purple-200/25 hover:bg-[#171020] sm:rounded-[1.35rem] sm:p-5"
                >
                  <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-purple-500/[0.05] blur-2xl transition group-hover:bg-purple-400/[0.12]" />
                  <div className="relative flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.035] transition duration-300 group-hover:scale-105 group-hover:border-purple-200/20 group-hover:bg-purple-200/[0.07] sm:h-12 sm:w-12">
                      <Icon size={23} style={{ color }} aria-hidden="true" />
                    </div>
                    <ArrowUpRight size={15} className="mt-1 text-white/20 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-200/80" aria-hidden="true" />
                  </div>
                  <h4 className="relative mt-4 truncate text-sm font-semibold text-white sm:text-base">{name}</h4>
                  <p className="relative mt-1.5 min-h-9 text-[11px] leading-5 text-white/45 sm:text-xs">{description}</p>
                  {activeCategory === "All technologies" && <span className="relative mt-3 inline-flex max-w-full truncate rounded-full border border-purple-200/10 bg-purple-200/[0.045] px-2.5 py-1 text-[9px] uppercase tracking-[0.11em] text-purple-100/55">{group}</span>}
                  <div className="absolute inset-x-4 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-purple-300/70 to-fuchsia-300/40 transition-transform duration-300 group-hover:scale-x-100" />
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
