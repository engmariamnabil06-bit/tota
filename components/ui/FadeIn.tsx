"use client";

import { useEffect, useRef, useState } from "react";

type FadeInProps = {
  children: React.ReactNode;
};

export default function FadeIn({ children }: FadeInProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);

    // Safety net for a section that is already on screen (very tall sections,
    // a restored scroll position). One deferred check, no scroll listeners:
    // every section running its own scroll handler is what made phones stutter.
    const initial = window.setTimeout(() => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        setVisible(true);
        observer.disconnect();
      }
    }, 220);

    return () => {
      observer.disconnect();
      window.clearTimeout(initial);
    };
  }, []);

  return (
    <div ref={ref} className={`fade-in-section${visible ? " is-visible" : ""}`}>
      {children}
    </div>
  );
}
