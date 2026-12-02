import Image from "next/image";
import { ArrowUpRight, Braces, Layers3, Workflow } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const focusAreas = [
  { icon: Layers3, title: "Frontend experiences", text: "Responsive, accessible interfaces with clear visual structure and thoughtful interactions." },
  { icon: Workflow, title: "Backend functionality", text: "Application logic, APIs, and the connections that make a product work beyond the screen." },
  { icon: Braces, title: "End-to-end thinking", text: "A full-product mindset: from understanding an idea to building, refining, and improving it." },
];

export default function About() {
  return (
    <section id="about" data-companion-section="About" className="relative px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-7xl">
        <SectionTitle
          number="01"
          badge="A little about me"
          title="Beyond the Interface"
          description="I enjoy connecting thoughtful design with reliable functionality to build complete digital experiences."
        />

        <div className="grid items-center gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-16">
          <div className="about-portrait-wrap relative mx-auto w-full max-w-[340px]">
            <div className="about-portrait-frame relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-purple-200/15 bg-[#100d17] shadow-[0_24px_90px_rgba(124,58,237,.18)]">
              <Image src="/images/tota.jpeg" alt="Mariam Nabil" fill priority={false} sizes="(max-width: 768px) 80vw, 340px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0814]/65 via-transparent to-purple-200/[0.05]" />
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-purple-200/15 bg-[#130d1d]/95 px-5 py-4 shadow-xl backdrop-blur-xl sm:-right-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-purple-200/65">My approach</p>
              <p className="mt-1 text-sm font-medium text-white">Build · Learn · Improve</p>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.23em] text-purple-200/70">Full-Stack Developer</p>
            <h3 className="mt-4 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.7rem]">
              I build the experience people see — and the systems that power it.
            </h3>
            <p className="mt-6 text-sm leading-8 text-white/60 sm:text-base">
              With 2+ years of hands-on experience, I enjoy the complete web development process. On the frontend, I focus on clean, responsive interfaces and smooth user experiences. On the backend, I work with application logic, APIs, and data management to connect everything into one product.
            </p>
            <p className="mt-4 text-sm leading-8 text-white/60 sm:text-base">
              I enjoy learning by building real projects, exploring new technologies, and improving the details that make a digital product easier and more enjoyable to use.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {focusAreas.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:-translate-y-1 hover:border-purple-200/20 hover:bg-purple-200/[0.035]">
                  <Icon size={19} className="text-purple-200" strokeWidth={1.6} />
                  <h4 className="mt-4 text-sm font-medium text-white">{title}</h4>
                  <p className="mt-2 text-xs leading-6 text-white/45">{text}</p>
                </article>
              ))}
            </div>
            <a href="#skills" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-purple-100 transition hover:gap-3">
              Explore my toolkit <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
