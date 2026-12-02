"use client";

import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" data-companion-section="Experience & Learning" className="relative isolate overflow-hidden bg-[#05010d] px-4 py-24 sm:px-6 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-purple-700/10 blur-[180px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-40 h-[430px] w-[430px] rounded-full bg-fuchsia-600/[0.08] blur-[170px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-[430px] w-[430px] rounded-full bg-violet-700/[0.08] blur-[170px]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle number="03" badge="My Journey" title="Experience & Learning" description="My learning path and hands-on experiences that continue to shape my development journey." />

        <div className="relative mx-auto mt-16 max-w-6xl">
          <div aria-hidden="true" className="absolute bottom-4 left-[12px] top-0 w-[3px] overflow-hidden rounded-full bg-white/10 sm:left-1/2 sm:-translate-x-1/2">
            <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 2.2, ease: "easeOut" }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-fuchsia-400 via-purple-500 to-cyan-400 shadow-[0_0_22px_rgba(168,85,247,.38)]" />
          </div>

          <motion.div initial={{ opacity: 0, top: 0 }} whileInView={{ opacity: 1, top: "calc(100% - 44px)" }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 3.1, ease: "easeInOut" }} className="absolute left-[-3px] top-0 z-30 sm:left-1/2 sm:-translate-x-1/2">
            <div className="relative rounded-full border border-purple-300/20 bg-[#12091d] p-2.5 shadow-[0_0_32px_rgba(168,85,247,.38)] sm:p-3">
              <div className="absolute left-1/2 top-[72%] h-14 w-6 -translate-x-1/2 rounded-full bg-gradient-to-b from-fuchsia-300/80 via-purple-500/55 to-transparent blur-lg" />
              <Rocket size={24} className="relative -rotate-45 text-purple-200 sm:h-8 sm:w-8" />
            </div>
          </motion.div>

          <div className="relative space-y-10 pl-9 sm:space-y-20 sm:pl-0 sm:pt-10">
            {experiences.map((item, index) => {
              const Icon = item.icon;
              const left = index % 2 === 0;
              return (
                <motion.article key={`${item.year}-${item.title}`} initial={{ opacity: 0, x: left ? -70 : 70, y: 16 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.75, delay: index * 0.12 }} className={`relative w-full sm:flex sm:w-[calc(50%-34px)] ${left ? "sm:mr-auto sm:justify-end" : "sm:ml-auto sm:justify-start"}`}>
                  <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.25 + index * 0.12, type: "spring" }} aria-hidden="true" className={`absolute left-[-33px] top-8 z-20 h-5 w-5 rounded-full border-[4px] border-[#05010d] bg-purple-300 shadow-[0_0_24px_#a855f7] sm:left-auto sm:top-10 ${left ? "sm:right-[-44px]" : "sm:left-[-44px]"}`} />
                  <span aria-hidden="true" className={`absolute top-[49px] hidden h-[2px] w-8 bg-gradient-to-r from-purple-500 to-fuchsia-400 sm:block ${left ? "right-[-34px]" : "left-[-34px]"}`} />

                  <motion.div whileHover={{ y: -8, scale: 1.012 }} transition={{ duration: 0.25 }} className="w-full rounded-[1.7rem] border border-purple-500/20 bg-white/[0.045] p-5 shadow-[0_15px_50px_rgba(0,0,0,.16)] backdrop-blur-xl transition-colors hover:border-purple-400/50 hover:bg-purple-500/[0.055] hover:shadow-[0_0_35px_rgba(124,58,237,.16)] sm:p-7 lg:p-8">
                    <div className="mb-5 flex items-center justify-between gap-4">
                      <div className="rounded-2xl border border-purple-400/15 bg-purple-500/15 p-3.5 text-purple-200 sm:p-4"><Icon size={26} /></div>
                      <span className="rounded-xl border border-purple-400/20 bg-purple-500/15 px-3.5 py-2 text-xs font-medium text-purple-200 sm:text-sm">{item.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-[1.7rem]">{item.title}</h3>
                    <p className="mt-2 text-sm font-medium text-purple-300 sm:text-base">{item.company}</p>
                    <p className="mt-4 text-sm leading-7 text-gray-300/80 sm:mt-6 sm:text-[15px] sm:leading-8">{item.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
                      {item.technologies.map((technology) => {
                        const TechIcon = technology.icon;
                        return (
                          <span key={technology.name} title={technology.name} className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-white/[0.045] text-purple-200 transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 hover:border-purple-400/60 hover:bg-purple-500/15 hover:shadow-[0_0_22px_rgba(168,85,247,.2)] sm:h-12 sm:w-12">
                            <TechIcon size={21} />
                            <span className="pointer-events-none absolute -bottom-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-purple-400/20 bg-[#140d20] px-2.5 py-1.5 text-[10px] text-white opacity-0 shadow-xl transition group-hover:opacity-100">{technology.name}</span>
                          </span>
                        );
                      })}
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
