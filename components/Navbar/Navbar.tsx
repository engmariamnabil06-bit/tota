"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Hand, Menu, X } from "lucide-react";
import { sectionLinks } from "@/lib/sections";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [progress, setProgress] = useState(0);
  const [hello, setHello] = useState(false);
  const helloTimer = useRef<number | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const root = document.documentElement;
        const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
        setProgress(Math.min(100, (window.scrollY / maxScroll) * 100));

        let current = "#home";
        for (const link of sectionLinks) {
          const section = document.querySelector<HTMLElement>(link.href);
          if (section && section.getBoundingClientRect().top <= 150) current = link.href;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  const handleHello = () => {
    window.dispatchEvent(new Event("portfolio:hello"));
    setHello(true);
    if (helloTimer.current !== null) window.clearTimeout(helloTimer.current);
    helloTimer.current = window.setTimeout(() => setHello(false), 1900);
  };

  useEffect(() => () => {
    if (helloTimer.current !== null) window.clearTimeout(helloTimer.current);
  }, []);

  // While the menu is open the page underneath stays put, and Escape closes it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
    <nav className="site-nav fixed left-0 top-0 z-50 w-full border-b border-white/[0.07] bg-[#05010d]/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <button type="button" onClick={handleHello} className="site-nav__brand-hand" aria-label="Tap the waving hand to say hello">
          <Hand size={21} strokeWidth={1.8} aria-hidden="true" />
          <span className="site-nav__brand-dot" aria-hidden="true">.</span>
          {hello && <span className="site-nav__hello" role="status">Hello!</span>}
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#contact" className="hidden min-h-10 items-center gap-2 rounded-full border border-purple-200/20 px-4 text-xs text-purple-50/85 transition hover:-translate-y-0.5 hover:border-purple-200/40 hover:bg-purple-200/[0.07] sm:inline-flex">
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-purple-200/30 hover:bg-purple-200/[0.06]"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <div className="site-nav__progress" aria-hidden="true" data-running={progress > 1 && progress < 99.5 ? "true" : "false"}><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
    </nav>

      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-native-scroll
          className="fixed inset-0 z-[60] overflow-y-auto bg-[#08070d]/[0.985] backdrop-blur-2xl"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[26rem] w-[26rem] rounded-full bg-purple-700/[0.16] blur-[150px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[22rem] w-[22rem] rounded-full bg-fuchsia-600/[0.09] blur-[140px]" />

          <div className="relative mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-center px-5 py-24 sm:px-8">
            <div className="mb-10 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/35">Menu</span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-purple-200/30 hover:bg-purple-200/[0.06]"
              >
                <X size={19} />
              </button>
            </div>

            <ul className="flex flex-col items-start gap-2 lg:items-end lg:gap-2.5">
              {sectionLinks.map((link) => {
                const isActive = active === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className="group flex items-center gap-3 sm:gap-4"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-[3px] rounded-full bg-gradient-to-r from-purple-300 to-fuchsia-300 transition-all duration-300 ${
                          isActive
                            ? "w-7 opacity-100 shadow-[0_0_14px_rgba(192,132,252,.8)] sm:w-12"
                            : "w-0 opacity-0 group-hover:w-7 group-hover:opacity-60 sm:group-hover:w-10"
                        }`}
                      />
                      <span
                        className={`block text-[clamp(2rem,6.4vw,3.5rem)] font-black leading-[0.92] tracking-[-0.05em] transition-colors duration-300 ${
                          isActive ? "text-white" : "text-white/40 group-hover:text-white"
                        }`}
                      >
                        {link.label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex justify-start lg:justify-end">
              <a
                href="#contact"
                onClick={closeMenu}
                className="group inline-flex items-center gap-3 text-[clamp(1.75rem,5.2vw,3rem)] font-black leading-none tracking-[-0.05em]"
              >
                <span className="bg-gradient-to-r from-purple-200 via-purple-300 to-fuchsia-300 bg-clip-text text-transparent transition-opacity duration-300 group-hover:opacity-80">
                  Let&apos;s talk
                </span>
                <ArrowUpRight size={26} className="shrink-0 text-purple-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
