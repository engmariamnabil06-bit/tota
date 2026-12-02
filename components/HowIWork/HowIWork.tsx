import { ArrowRight, Compass, DraftingCompass, Code2, Rocket } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const steps = [
  { number: "01", title: "Discovery", description: "Understand the goal, audience, key requirements, and what success should look like.", icon: Compass },
  { number: "02", title: "Planning & Design", description: "Organize the content and shape a clear interface before moving into implementation.", icon: DraftingCompass },
  { number: "03", title: "Development", description: "Build responsive components, connect the required functionality, and refine the details.", icon: Code2 },
  { number: "04", title: "Launch & Support", description: "Prepare the experience for release, check it across screens, and improve it through feedback.", icon: Rocket },
];

export default function HowIWork() {
  return (
    <section id="how-i-work" data-companion-section="How I Work" className="relative overflow-hidden bg-[#08070d] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-purple-700/[0.08] blur-[130px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle number="05" badge="A thoughtful process" title="How I Work" description="A clear process keeps the work focused, collaborative, and easier to improve at every stage." />
        <div className="relative mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ number, title, description, icon: Icon }, index) => (
            <article key={number} className="group relative rounded-[1.6rem] border border-white/[0.085] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-purple-200/25 hover:bg-purple-200/[0.035] sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-[0.18em] text-purple-200/60">{number}</span>
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-purple-200/15 bg-purple-200/[0.06] text-purple-100"><Icon size={20} strokeWidth={1.6} /></span>
              </div>
              <h3 className="mt-7 text-xl font-medium tracking-[-0.04em] text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/50">{description}</p>
              {index < steps.length - 1 && <ArrowRight className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 text-purple-200/40 xl:block" />}
              <div className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-purple-300/65 to-fuchsia-300/30 transition-transform duration-300 group-hover:scale-x-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
