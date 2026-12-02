"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Sparkles } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section id="home" data-companion-section="Home" className="hero-section relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:pb-16">
      <div aria-hidden="true" className="hero-glow hero-glow--one" />
      <div aria-hidden="true" className="hero-glow hero-glow--two" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-4">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative z-10 mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200/15 bg-purple-200/[0.055] px-4 py-2 text-xs font-medium tracking-wide text-purple-100/85 sm:text-sm">
            <span className="availability-indicator" aria-hidden="true"><span className="availability-indicator__pulse" /><span className="availability-indicator__dot" /></span>
            <span>Open to opportunities</span>
          </div>
          <p className="text-sm font-medium tracking-[0.2em] text-purple-200/75 sm:text-base">HELLO, I&apos;M</p>
          <h1 className="mt-4 text-[clamp(2.8rem,8vw,5.8rem)] font-semibold leading-[.98] tracking-[-.075em] text-white">Mariam <span className="hero-name-accent">Nabil</span></h1>
          <h2 className="mt-6 flex items-center justify-center gap-2 text-xl font-medium text-purple-100 sm:text-2xl lg:justify-start"><Code2 size={21} className="text-purple-300" /> Full-Stack Developer</h2>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-purple-200/15 bg-purple-200/[0.055] px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-purple-100/80 sm:text-xs">
            <span className="text-base font-semibold tracking-normal text-white">2+</span>
            <span>YEARS OF HANDS-ON EXPERIENCE</span>
          </div>
          <div className="mt-5 min-h-8 text-base text-white/75 sm:text-lg"><TypeAnimation sequence={["Building complete web experiences.", 1800, "Creating responsive interfaces.", 1800, "Connecting frontends with backend systems.", 1800, "Turning ideas into useful products.", 1800]} wrapper="span" speed={48} deletionSpeed={60} repeat={Infinity} /></div>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8 lg:mx-0">I&apos;m a Full-Stack Developer who enjoys building end-to-end web experiences — from thoughtful, responsive user interfaces to backend logic and data-driven features. I turn ideas into practical digital products and keep growing through hands-on projects.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-purple-200 px-6 text-sm font-semibold text-[#17111f] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200">Explore my work <ArrowUpRight size={16} /></a>
            <a href="/CV.pdf" download className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-6 text-sm font-medium text-white/85 transition hover:border-purple-200/40 hover:bg-purple-200/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-200">Download CV</a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-white/35 lg:justify-start"><Sparkles size={13} className="text-purple-200/70" /> Building, learning, and improving with every project</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: .9, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15 }} aria-hidden="true" className="hero-scene relative mx-auto flex w-full max-w-[500px] items-center justify-center lg:max-w-none">
          <div className="hero-scene__halo" />
          <div className="hero-scene__orbit" />
          <div className="hero-scene__orbit hero-scene__orbit--two" />
          <div className="hero-scene__platform" aria-hidden="true" />
          <span className="hero-scene__spark hero-scene__spark--one" />
          <span className="hero-scene__spark hero-scene__spark--two" />
          <span className="hero-scene__spark hero-scene__spark--three" />
        </motion.div>
      </div>
      <a href="#about" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/35 transition hover:text-purple-100 sm:inline-flex" aria-label="Scroll to About section">Scroll to explore <ArrowDown size={13} /></a>
    </section>
  );
}
