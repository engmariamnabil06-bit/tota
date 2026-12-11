"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Hand } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [progress, setProgress] = useState(0);
  const [hello, setHello] = useState(false);
  const helloTimer = useRef<number | null>(null);

  useEffect(() => {
    let frame = 0;
    // Resolved once: querying every section on every scroll frame is what made
    // the progress bar stutter on a phone.
    const sections = links
      .map((link) => ({ href: link.href, node: document.querySelector<HTMLElement>(link.href) }))
      .filter((entry): entry is { href: string; node: HTMLElement } => Boolean(entry.node));
    const update = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const root = document.documentElement;
        const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
        const nextProgress = Math.min(100, (window.scrollY / maxScroll) * 100);
        setProgress((value) => (Math.abs(value - nextProgress) < 0.5 ? value : nextProgress));

        let current = "#home";
        for (const section of sections) {
          if (section.node.getBoundingClientRect().top <= 150) current = section.href;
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

  return (
    <nav className="site-nav fixed left-0 top-0 z-50 w-full border-b border-white/[0.07] bg-[#05010d]/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <button type="button" onClick={handleHello} className="site-nav__brand-hand" aria-label="Tap the waving hand to say hello">
          <Hand size={21} strokeWidth={1.8} aria-hidden="true" />
          <span className="site-nav__brand-dot" aria-hidden="true">.</span>
          {hello && <span className="site-nav__hello" role="status">Hello!</span>}
        </button>

        <ul className="hidden items-center gap-3 lg:flex xl:gap-5">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                aria-current={active === link.href ? "location" : undefined}
                className={`site-nav__link relative inline-flex min-h-10 items-center px-1 text-[12px] transition-colors xl:text-[13px] ${active === link.href ? "text-purple-100" : "text-white/55 hover:text-purple-100"}`}
              >
                {link.name}
                <span className={`absolute inset-x-1 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-purple-300 to-fuchsia-300 transition-transform duration-300 ${active === link.href ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden min-h-10 items-center gap-2 rounded-full border border-purple-200/20 px-4 text-xs text-purple-50/85 transition hover:-translate-y-0.5 hover:border-purple-200/40 hover:bg-purple-200/[0.07] sm:inline-flex">
          Let&apos;s talk <ArrowUpRight size={14} />
        </a>
        <button type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-purple-200/30 hover:bg-purple-200/[0.06] lg:hidden">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <div className="site-nav__progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>

      {open && (
        <div id="mobile-navigation" className="border-t border-white/[0.07] bg-[#100d17]/[0.97] px-5 py-4 backdrop-blur-2xl lg:hidden">
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-3">
            {links.map((link) => (
              <li key={link.name}>
                <a href={link.href} onClick={closeMenu} aria-current={active === link.href ? "location" : undefined} className={`block rounded-xl border px-3 py-3 text-sm transition ${active === link.href ? "border-purple-200/20 bg-purple-200/[0.09] text-white" : "border-transparent text-white/65 hover:bg-purple-200/[0.06] hover:text-white"}`}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
