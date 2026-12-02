"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer data-companion-section="Footer" className="portfolio-footer relative overflow-hidden border-t border-white/[0.08] bg-[#08070d] py-9 sm:py-10">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-48 w-72 -translate-x-1/2 rounded-full bg-purple-600/[0.08] blur-[110px]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-2 px-5 text-center sm:px-8">
        <motion.a href="#home" whileHover={{ y: -2 }} className="portfolio-footer__brand bg-gradient-to-r from-white via-purple-100 to-purple-400 bg-clip-text text-transparent">
          Mariam.
        </motion.a>
        <p className="text-xs font-semibold tracking-wide text-white/75 sm:text-sm">Full-Stack Developer</p>
        <p className="max-w-xl text-[11px] leading-5 text-white/45 sm:text-xs">Building thoughtful web experiences, one iteration at a time.</p>
        <div className="my-2 h-px w-full max-w-2xl bg-gradient-to-r from-transparent via-purple-500/25 to-transparent" />
        <div className="flex flex-col items-center justify-center gap-1 text-[10px] text-white/35 sm:flex-row sm:gap-2 sm:text-[11px]">
          <span>© 2026 Mariam Nabil. All Rights Reserved.</span>
          <span className="hidden text-purple-300/50 sm:inline" aria-hidden="true">·</span>
          <a href="#contact" className="inline-flex items-center gap-1 transition hover:text-purple-200">Get in touch <ArrowUpRight size={11} /></a>
        </div>
      </div>
    </footer>
  );
}
