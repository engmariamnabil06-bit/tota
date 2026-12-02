"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.35 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canUseCursor = pointerQuery.matches && !motionQuery.matches;
    if (!canUseCursor) return;
    const enableFrame = window.requestAnimationFrame(() => setEnabled(true));

    const root = document.documentElement;
    root.classList.add("custom-cursor-enabled");
    const isTextEntry = (target: EventTarget | null) => target instanceof Element && !!target.closest("input, textarea, select, [contenteditable='true']");
    const isAction = (target: EventTarget | null) => target instanceof Element && !!target.closest("a, button, [role='button'], summary");
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(!isTextEntry(event.target));
      setInteractive(isAction(event.target));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    return () => {
      window.cancelAnimationFrame(enableFrame);
      root.classList.remove("custom-cursor-enabled");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <motion.div aria-hidden="true" className={`custom-cursor ${visible ? "is-visible" : ""} ${interactive ? "is-interactive" : ""}`} style={{ x: smoothX, y: smoothY }}>
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
    </motion.div>
  );
}
