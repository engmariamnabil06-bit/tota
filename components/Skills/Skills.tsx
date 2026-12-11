"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaFigma,
  FaGitAlt,
  FaGithub,
  FaHtml5,
} from "react-icons/fa";
import {
  SiFontawesome,
  SiFramer,
  SiJavascript,
  SiLeaflet,
  SiLucide,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from "react-icons/si";
import SectionTitle from "@/components/ui/SectionTitle";

type StackItem = {
  name: string;
  note: string;
  icon: IconType;
  color: string;
};

/**
 * One stack, one grid. Interface first, then the server and data layer,
 * then the tools around them.
 */
const stack: StackItem[] = [
  { name: "HTML5", note: "Semantic structure", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", note: "Responsive styling", icon: FaCss3Alt, color: "#1572B6" },
  { name: "JavaScript", note: "Modern ES6+", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", note: "Typed JavaScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", note: "Component-based UI", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", note: "React framework", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", note: "Utility-first styling", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Framer Motion", note: "Animation", icon: SiFramer, color: "#0055FF" },
  { name: "Lucide", note: "Icon set", icon: SiLucide, color: "#F56565" },
  { name: "Font Awesome", note: "Icon library", icon: SiFontawesome, color: "#538DD7" },
  { name: "Leaflet", note: "Interactive maps", icon: SiLeaflet, color: "#199900" },
  { name: "Node.js", note: "JavaScript runtime", icon: SiNodedotjs, color: "#68A063" },
  { name: "Python", note: "Pandas and scikit-learn", icon: SiPython, color: "#3776AB" },
  { name: "PostgreSQL", note: "Relational database", icon: SiPostgresql, color: "#336791" },
  { name: "Prisma", note: "Database ORM", icon: SiPrisma, color: "#8B9CFF" },
  { name: "Zod", note: "Schema validation", icon: SiZod, color: "#3E67B1" },
  { name: "Figma", note: "Interface design", icon: FaFigma, color: "#A259FF" },
  { name: "Git", note: "Version control", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", note: "Code hosting", icon: FaGithub, color: "#FFFFFF" },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" data-companion-section="Technologies" className="relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-14 h-96 w-96 rounded-full bg-purple-700/[0.10] blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-fuchsia-600/[0.06] blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-700/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          number="02"
          badge="My toolkit"
          title="Technologies I Use"
          description="A clear look at the technologies I use to build complete, responsive web experiences — from the interface to the server and data layer."
        />

        <div className="mx-auto max-w-3xl">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 sm:mb-6">
            <h3 className="text-base font-semibold tracking-[-0.01em] text-white sm:text-lg">My tech stack</h3>
            <p className="text-xs text-white/45 sm:text-sm">Technologies I&apos;ve been working with.</p>
          </div>

          <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {stack.map(({ name, note, icon: Icon, color }, index) => (
              <motion.li
                key={name}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: Math.min(index, 10) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group w-[calc(33.333%-0.5rem)] sm:w-[calc(25%-0.75rem)]"
              >
                <div
                  title={note}
                  className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-2 py-5 transition duration-300 hover:-translate-y-1 hover:border-purple-200/30 hover:bg-purple-200/[0.06] hover:shadow-[0_18px_40px_-24px_rgba(168,85,247,.65)] sm:gap-4 sm:py-7"
                >
                  <Icon
                    size={40}
                    aria-hidden="true"
                    className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-[1.08] sm:h-11 sm:w-11"
                    style={{ color }}
                  />
                  <span className="text-center text-[11px] font-medium tracking-[0.01em] text-white/70 transition group-hover:text-white sm:text-[13px]">
                    {name}
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
