"use client";

import { useEffect, useState } from "react";
import { sectionLinks } from "@/lib/sections";

const railLinks = sectionLinks.filter((link) => link.num !== null);

/**
 * Fixed numbered rail on the left. It only appears once the hero has scrolled
 * away, keeps to the page gutter (names slide out on hover until the viewport is
 * wide enough to hold them), and hides itself below 1400px so it never sits on
 * top of her content or competes with the top nav.
 */
export default function SectionRail() {
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const threshold = window.innerHeight * 0.42;
      let current = "";
      for (const link of railLinks) {
        const section = document.querySelector<HTMLElement>(link.href);
        if (section && section.getBoundingClientRect().top <= threshold) current = link.href;
      }
      setActive(current);
      setVisible(window.scrollY > window.innerHeight * 0.55);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Page sections"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`fixed left-2.5 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 min-[1400px]:block ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <ol className="flex flex-col gap-3">
        {railLinks.map((link) => {
          const isActive = active === link.href;
          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={`${link.num} ${link.label}`}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center gap-2 py-0.5"
              >
                <span
                  aria-hidden="true"
                  className={`block h-px rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-gradient-to-r from-purple-300 to-fuchsia-300 shadow-[0_0_8px_rgba(192,132,252,.8)]"
                      : "w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/45"
                  }`}
                />
                <span
                  className={`font-mono text-[10px] leading-none tracking-[0.1em] transition-colors ${
                    isActive ? "text-purple-200" : "text-white/35 group-hover:text-white/70"
                  }`}
                >
                  {link.num}
                </span>
                <span
                  className={`whitespace-nowrap text-[10px] font-semibold uppercase leading-none tracking-[0.16em] transition-all duration-300 min-[1600px]:opacity-100 ${
                    isActive ? "text-white" : "text-white/45"
                  } ${hovered ? "opacity-100" : "opacity-0"}`}
                >
                  {link.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
