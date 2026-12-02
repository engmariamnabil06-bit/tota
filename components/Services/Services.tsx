"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, LayoutDashboard, Palette, PanelsTopLeft, Wrench } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const services = [
  {
    number: "01",
    title: "Landing Pages",
    type: "Launch · Promote · Convert",
    description: "Focused, responsive one-page websites for products, campaigns, services, and new ideas — with clear messaging and purposeful calls to action.",
    points: ["Responsive page structure", "Clear content hierarchy", "Contact and CTA sections"],
    Icon: PanelsTopLeft,
  },
  {
    number: "02",
    title: "Business Websites",
    type: "Present · Explain · Connect",
    description: "Multi-section websites that help a business explain what it offers, build trust, showcase its work, and make it easy for customers to get in touch.",
    points: ["Service and about pages", "Project or gallery sections", "Contact experience"],
    Icon: BriefcaseBusiness,
  },
  {
    number: "03",
    title: "Portfolios",
    type: "Personal brand · Showcase",
    description: "Personal portfolio websites for developers, designers, and independent professionals, built to present skills, selected work, and credentials clearly.",
    points: ["Project presentation", "Skills and certificates", "Professional contact links"],
    Icon: Palette,
  },
  {
    number: "04",
    title: "Platforms & Web Apps",
    type: "Organize · Manage · Scale",
    description: "Interactive web experiences with reusable interfaces and connected application logic — such as portals, dashboards, and learning or service platforms.",
    points: ["Frontend and backend flows", "Forms and data-driven views", "Responsive user experience"],
    Icon: LayoutDashboard,
  },
  {
    number: "05",
    title: "Website Improvements",
    type: "Refine · Improve · Maintain",
    description: "Targeted updates to existing websites, from responsive fixes and interface refinements to improving navigation, interactions, and usability.",
    points: ["Responsive adjustments", "UI and interaction polish", "Content and layout updates"],
    Icon: Wrench,
  },
];

export default function Services() {
  return (
    <section id="services" data-companion-section="Services" className="relative isolate overflow-hidden bg-[#08070d] px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-700/[0.10] blur-[145px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-fuchsia-600/[0.07] blur-[145px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle number="06" badge="What I can build" title="Services" description="From a focused landing page to a complete web platform, I build responsive digital experiences around the needs of each project." />

        <div className="services-grid mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services.map(({ number, title, type, description, points, Icon }, index) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="service-card group relative flex min-w-0 flex-col overflow-hidden rounded-[1.65rem] border border-white/[0.085] bg-white/[0.025] p-5 shadow-[0_18px_55px_rgba(0,0,0,.12)] transition-colors duration-300 hover:border-purple-200/25 hover:bg-purple-200/[0.035] sm:p-6"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-purple-500/[0.07] blur-3xl transition group-hover:bg-fuchsia-400/[0.12]" />
              <div className="relative flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-200/15 bg-purple-200/[0.07] text-purple-200 transition duration-300 group-hover:scale-105 group-hover:bg-purple-200/[0.12]">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs tracking-[0.16em] text-white/30">{number}</span>
              </div>
              <p className="relative mt-6 text-[9px] font-semibold uppercase tracking-[0.18em] text-purple-200/60">{type}</p>
              <h3 className="relative mt-2 text-xl font-semibold tracking-[-0.045em] text-white sm:text-[1.35rem]">{title}</h3>
              <p className="relative mt-3 flex-1 text-sm leading-7 text-white/55">{description}</p>
              <ul className="relative mt-5 grid gap-2 border-t border-white/[0.08] pt-4">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs leading-5 text-white/48">
                    <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-purple-300 shadow-[0_0_9px_rgba(216,180,254,.6)]" />
                    {point}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="relative mt-6 inline-flex min-h-10 w-fit items-center gap-2 text-xs font-semibold text-purple-100 transition hover:gap-3 hover:text-white">
                Discuss a project <ArrowUpRight size={14} />
              </a>
              <div aria-hidden="true" className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-purple-300/70 via-fuchsia-300/45 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-purple-200/10 bg-gradient-to-r from-purple-300/[0.07] via-white/[0.025] to-fuchsia-300/[0.055] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-purple-200/[0.09] text-purple-200"><BriefcaseBusiness size={17} /></span>
            <div>
              <h3 className="text-sm font-semibold text-white">Have a project in mind?</h3>
              <p className="mt-1 text-xs leading-6 text-white/48">Tell me what you are planning, and we can discuss the right scope for it.</p>
            </div>
          </div>
          <a href="#contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-purple-200 px-5 text-xs font-semibold text-[#17111f] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-purple-200">
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
