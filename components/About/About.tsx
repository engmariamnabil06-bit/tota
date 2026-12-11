import Image from "next/image";
import { ArrowUpRight, Braces, Layers3, Workflow } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const focusAreas = [
  { icon: Layers3, title: "Front-end", text: "Layouts that hold up on a phone, a clear reading order, and interactions that stay out of the way." },
  { icon: Workflow, title: "Data and logic", text: "Accounts, saved progress, forms, and the connections that make a page do something rather than only show something." },
  { icon: Braces, title: "Business first", text: "Studying Business Administration, I start from the goal and the audience, not the framework." },
];

export default function About() {
  return (
    <section id="about" data-companion-section="About" className="relative px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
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
            <p className="text-xs font-semibold uppercase tracking-[0.23em] text-purple-200/70">Web Developer</p>
            <h3 className="mt-4 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.055em] text-white sm:text-4xl lg:text-[2.7rem]">
              I build the part people see, and I connect it to what runs behind it.
            </h3>
            <p className="mt-6 text-sm leading-8 text-white/60 sm:text-base">
              Most of my work is front-end: layout, responsive behaviour, and the details that make a page easy to use. Where a project needed it, I built the other side too: accounts, saved progress, forms, and the logic that ties them together. My latest project, a learning platform for my programming sessions, runs on Next.js, with Prisma for the database, Clerk for accounts and Cloudinary for images.
            </p>
            <p className="mt-4 text-sm leading-8 text-white/60 sm:text-base">
              I&apos;m in my third year of Business Administration, so I ask who the site is for and what it should get them to do before I open an editor. I also teach beginner programming, which keeps my basics honest: if I can&apos;t explain it simply, I don&apos;t know it well enough yet.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {focusAreas.map(({ icon: Icon, title, text }) => (
                <article key={title} className="card-surface rounded-2xl border p-4 transition hover:-translate-y-1 hover:border-purple-200/20">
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
