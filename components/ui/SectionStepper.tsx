"use client";

import { useEffect } from "react";

/**
 * One gesture moves one screen, the way mina-emad.site steps between its
 * full-screen sections. Sections taller than the viewport get a stop at every
 * viewport height, so they page through instead of trapping the reader.
 */
const DURATION = 720;
const MIN_DELTA = 24;
const IDLE_RESET = 180;
const COOLDOWN = 140;
const GESTURE_GAP = 220;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function SectionStepper() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;
    // Phones get stops aligned to content blocks; desktops keep viewport-height steps.
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    let stops: number[] = [];
    let animating = false;
    let accumulated = 0;
    let idleTimer = 0;
    let frame = 0;
    let cooldownUntil = 0;
    let lastWheelAt = 0;
    let awaitingGap = false;
    let touchActive = false;
    let touchStartX = 0;
    let touchStartY = 0;

    const viewportOf = () => window.innerHeight;

    const dedupe = (values: number[]) =>
      [...new Set(values.map((value) => Math.round(value)))]
        .filter((value) => value >= 0)
        .sort((a, b) => a - b)
        .filter((value, index, all) => index === 0 || value - all[index - 1] > 24);

    /** Desktop: a stop at every section start and every viewport height inside it. */
    const measureDesktop = () => {
      const viewport = viewportOf();
      const nodes = [...document.querySelectorAll<HTMLElement>("main > section, main > .fade-in-section")]
        .filter((node) => node.offsetHeight > 4);

      const list: number[] = [0];
      for (const node of nodes) {
        const top = Math.round(node.getBoundingClientRect().top + window.scrollY);
        const height = node.offsetHeight;
        list.push(top);
        for (let y = top + viewport; y < top + height - viewport * 0.5; y += viewport) list.push(Math.round(y));
      }
      list.push(Math.round(document.documentElement.scrollHeight - viewport));
      stops = dedupe(list);
    };

    /**
     * Phone: a stop always lands on the top of a whole block, so a stop never
     * cuts a heading, a paragraph or a card in half. Each stop is the furthest
     * block boundary still reachable within one screen, so nothing is skipped.
     */
    const measureMobile = () => {
      const viewport = viewportOf();
      const maxScroll = Math.round(document.documentElement.scrollHeight - viewport);

      const blocks = [...document.querySelectorAll<HTMLElement>(
        "main > section, main > .fade-in-section, main section > h1, main section > h2, main section > h3, " +
        "main section > div > h2, main section > div > h3, main .project-card, main .service-card, " +
        "main .certificate-slide, main .stat-card, main form, main .about-copy, main .about-portrait, main .skills-panel",
      )].filter((node) => node.offsetHeight > 4 && node.offsetHeight <= viewport * 1.05);

      const tops = blocks
        .map((node) => Math.round(node.getBoundingClientRect().top + window.scrollY))
        .filter((top) => top >= 0)
        .sort((a, b) => a - b);

      const list: number[] = [0];
      let current = 0;
      let guard = 0;
      while (current < maxScroll && guard < 200) {
        guard += 1;
        const reach = current + viewport;
        let next = 0;
        for (const top of tops) {
          if (top > current + 40 && top <= reach - 12) next = top;
          else if (top > reach - 12) break;
        }
        if (!next) next = Math.min(maxScroll, current + viewport);
        list.push(next);
        current = next;
      }
      list.push(maxScroll);
      stops = dedupe(list);
    };

    const measure = () => (coarsePointer.matches ? measureMobile() : measureDesktop());

    const animateTo = (target: number) => {
      const start = window.scrollY;
      const distance = target - start;
      if (Math.abs(distance) < 2) return;

      animating = true;
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      const startedAt = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / DURATION);
        window.scrollTo(0, start + distance * easeInOutCubic(progress));
        if (progress < 1) {
          frame = requestAnimationFrame(step);
          return;
        }
        root.style.scrollBehavior = previousBehavior;
        animating = false;
        cooldownUntil = performance.now() + COOLDOWN;
      };

      frame = requestAnimationFrame(step);
    };

    const go = (direction: 1 | -1) => {
      const y = window.scrollY;
      const target = direction > 0
        ? stops.find((stop) => stop > y + 12)
        : [...stops].reverse().find((stop) => stop < y - 12);
      if (target === undefined) return;
      animateTo(target);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      if (document.body.style.overflow === "hidden") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-native-scroll]")) return;

      const now = performance.now();
      const gap = now - lastWheelAt;
      lastWheelAt = now;

      if (awaitingGap) {
        if (gap <= GESTURE_GAP) {
          event.preventDefault();
          return;
        }
        awaitingGap = false;
        accumulated = 0;
      }

      if (animating || now < cooldownUntil) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      accumulated += event.deltaY;
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => { accumulated = 0; }, IDLE_RESET);

      if (Math.abs(accumulated) >= MIN_DELTA) {
        const direction = accumulated > 0 ? 1 : -1;
        accumulated = 0;
        awaitingGap = true;
        go(direction);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(input|textarea|select)$/i.test(target.tagName)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.body.style.overflow === "hidden") return;

      if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        if (!animating) go(1);
      }
      if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        if (!animating) go(-1);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchActive = false;
      if (event.touches.length !== 1) return;
      if (document.body.style.overflow === "hidden") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [data-native-scroll]")) return;
      const touch = event.touches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      touchActive = true;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!touchActive || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const deltaY = touchStartY - touch.clientY;
      const deltaX = touchStartX - touch.clientX;
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
        touchActive = false;
        return;
      }
      if (Math.abs(deltaY) > 8) event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!touchActive) return;
      touchActive = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const deltaY = touchStartY - touch.clientY;
      const deltaX = touchStartX - touch.clientX;
      if (Math.abs(deltaY) < 44 || Math.abs(deltaY) < Math.abs(deltaX) * 1.2) return;
      if (animating) return;
      go(deltaY > 0 ? 1 : -1);
    };

    const onTouchCancel = () => {
      touchActive = false;
    };

    const onResize = () => measure();

    measure();
    // Fonts, images and the reveal animations all change section heights after
    // mount, so stops are recomputed as the page settles.
    const remeasure = () => measure();
    const settleTimers = [120, 400, 900, 1600].map((delay) => window.setTimeout(remeasure, delay));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure).catch(() => {});
    const observer = new ResizeObserver(remeasure);
    observer.observe(document.body);
    window.addEventListener("load", remeasure);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      settleTimers.forEach((timer) => window.clearTimeout(timer));
      observer.disconnect();
      window.removeEventListener("load", remeasure);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return null;
}
