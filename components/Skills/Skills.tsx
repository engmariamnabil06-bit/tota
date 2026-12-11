"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TECH } from "@/lib/techIcons";
import SectionTitle from "@/components/ui/SectionTitle";

type StackItem = {
  name: string;
  key: string;
  note: string;
};

/**
 * One stack, one grid. Interface first, then the server and data layer,
 * then the tools around them. Logos sit straight on the background - no card,
 * no border - and each one links to that technology's official site.
 */
const stack: StackItem[] = [
  { name: "HTML5", key: "html5", note: "Semantic structure" },
  { name: "CSS3", key: "css3", note: "Responsive styling" },
  { name: "JavaScript", key: "javascript", note: "Modern ES6+" },
  { name: "TypeScript", key: "typescript", note: "Typed JavaScript" },
  { name: "React", key: "react", note: "Component-based UI" },
  { name: "Next.js", key: "next.js", note: "React framework" },
  { name: "Tailwind CSS", key: "tailwind css", note: "Utility-first styling" },
  { name: "Framer Motion", key: "framer motion", note: "Animation" },
  { name: "Lucide", key: "lucide", note: "Icon set" },
  { name: "Font Awesome", key: "font awesome", note: "Icon library" },
  { name: "Leaflet", key: "leaflet", note: "Interactive maps" },
  { name: "Node.js", key: "node.js", note: "JavaScript runtime" },
  { name: "Python", key: "python", note: "Pandas and scikit-learn" },
  { name: "PostgreSQL", key: "postgresql", note: "Relational database" },
  { name: "Git", key: "git", note: "Version control" },
  { name: "GitHub", key: "github", note: "Code hosting" },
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

        <div className="mx-auto max-w-5xl">
          <div className="mb-9 flex flex-col gap-y-2 sm:mb-12 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4 sm:gap-y-1">
            <h3 className="text-base font-semibold tracking-[-0.01em] text-white sm:text-lg">My tech stack</h3>
            <p className="text-xs text-white/45 sm:text-sm">Technologies I&apos;ve been working with.</p>
          </div>

          <ul className="grid grid-cols-3 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-6 lg:gap-x-10">
            {stack.map(({ name, key, note }, index) => {
              const entry = TECH[key];
              return (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: reduceMotion ? 0 : 0.5, delay: Math.min(index, 10) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={entry.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={note}
                    className="group flex flex-col items-start gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={entry.logo}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="h-12 w-12 select-none sm:h-14 sm:w-14"
                    />
                    <span className="whitespace-nowrap text-[11px] leading-none text-white/45 transition-colors duration-200 group-hover:text-white sm:text-xs">
                      {name}
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
