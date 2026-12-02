
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const IDLE_AVATAR = "/images/mariam-avatar-idle.gif";
const WAVE_AVATAR = "/images/mariam-avatar-wave.gif";
const STATIC_AVATAR = "/images/mariam-avatar-static.png";
const HELLO_EVENT = "portfolio:hello";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const lerp = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

const smoothStep = (value: number) =>
  value * value * (3 - 2 * value);

export default function ScrollCompanion() {
  const reduceMotion = useReducedMotion();

  const rootRef = useRef<HTMLElementTagNameMap["aside"] | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [showHello, setShowHello] = useState(false);
  const [mode, setMode] = useState<"hero" | "floating">("hero");
  const [currentSection, setCurrentSection] = useState("");

  const waveTimer = useRef<number | null>(null);
  const helloTimer = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  const scrollRotation = useRef({ x: 0, y: 0, z: 0 });

  const rawLeft = useMotionValue(0);
  const rawTop = useMotionValue(0);
  const rawWidth = useMotionValue(220);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawRotateZ = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const rawOpacity = useMotionValue(0);

  const left = useSpring(rawLeft, {
    stiffness: 82,
    damping: 25,
    mass: 0.75,
  });

  const top = useSpring(rawTop, {
    stiffness: 76,
    damping: 24,
    mass: 0.78,
  });

  const width = useSpring(rawWidth, {
    stiffness: 74,
    damping: 22,
    mass: 0.7,
  });

  const rotateX = useSpring(rawRotateX, {
    stiffness: 85,
    damping: 21,
    mass: 0.7,
  });

  const rotateY = useSpring(rawRotateY, {
    stiffness: 78,
    damping: 20,
    mass: 0.75,
  });

  const rotateZ = useSpring(rawRotateZ, {
    stiffness: 82,
    damping: 23,
  });

  const scale = useSpring(rawScale, {
    stiffness: 90,
    damping: 24,
  });

  const opacity = useSpring(rawOpacity, {
    stiffness: 100,
    damping: 26,
  });

  // Detect mobile screens.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");

    const updateMobileState = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateMobileState();

    mediaQuery.addEventListener("change", updateMobileState);

    return () => {
      mediaQuery.removeEventListener("change", updateMobileState);
    };
  }, []);

  const waveOnce = useCallback((duration = 1450) => {
    setIsWaving(true);

    if (waveTimer.current !== null) {
      window.clearTimeout(waveTimer.current);
    }

    waveTimer.current = window.setTimeout(() => {
      setIsWaving(false);
      waveTimer.current = null;
    }, duration);
  }, []);

  const sayHello = useCallback(() => {
    waveOnce(1700);
    setShowHello(true);

    if (helloTimer.current !== null) {
      window.clearTimeout(helloTimer.current);
    }

    helloTimer.current = window.setTimeout(() => {
      setShowHello(false);
      helloTimer.current = null;
    }, 2200);
  }, [waveOnce]);

  // Listen for hello events.
  useEffect(() => {
    const handleHello = () => sayHello();

    window.addEventListener(HELLO_EVENT, handleHello);

    return () => {
      window.removeEventListener(HELLO_EVENT, handleHello);
    };
  }, [sayHello]);

  // Scroll positioning and animation.
  useEffect(() => {
    const update = () => {
      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const isPhone = viewportWidth <= 639;
        const isTablet =
          viewportWidth > 639 && viewportWidth <= 1023;

        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - viewportHeight
        );

        const progress = clamp(window.scrollY / maxScroll, 0, 1);

        let activeSection = "Home";

        const sectionNodes = document.querySelectorAll<HTMLElement>(
          "[data-companion-section]"
        );

        sectionNodes.forEach((section) => {
          if (
            section.getBoundingClientRect().top <=
            viewportHeight * 0.43
          ) {
            activeSection =
              section.dataset.companionSection || activeSection;
          }
        });

        setCurrentSection((current) =>
          current === activeSection ? current : activeSection
        );

        const stage =
          document.querySelector<HTMLElement>(".hero-scene");

        const stageRect = stage?.getBoundingClientRect();

        const heroWidth = isPhone
          ? Math.min(140, viewportWidth * 0.36)
          : isTablet
            ? Math.min(205, viewportWidth * 0.26)
            : Math.min(258, viewportWidth * 0.205);

        const floatWidth = isPhone ? 68 : isTablet ? 105 : 136;

        const heroHeight = heroWidth * (444 / 393);
        const floatHeight = floatWidth * (444 / 393);

        const centerX = stageRect
          ? stageRect.left + stageRect.width * 0.5
          : viewportWidth * 0.72;

        const centerY = stageRect
          ? stageRect.top + stageRect.height * 0.52
          : viewportHeight * 0.48;

        const heroLeft = centerX - heroWidth * 0.5;
        const heroTop = centerY - heroHeight * 0.5;

        const exitProgress = stageRect
          ? smoothStep(
              clamp(
                (viewportHeight * 0.53 - centerY) /
                  (viewportHeight * 0.78),
                0,
                1
              )
            )
          : 1;

        const floatLeft =
          viewportWidth - floatWidth - (isPhone ? 7 : 18);

        const floatTop = isPhone
          ? viewportHeight - floatHeight - 88
          : viewportHeight * (isTablet ? 0.59 : 0.56) -
            floatHeight * 0.25;

        // Less movement on mobile.
        const driftX = reduceMotion || isPhone
          ? 0
          : Math.sin(progress * Math.PI * 2.2) * 10;

        const driftY = reduceMotion || isPhone
          ? 0
          : Math.sin(progress * Math.PI * 2.8 + 0.7) *
            (isPhone ? 5 : 13);

        const t = exitProgress;

        rawLeft.set(lerp(heroLeft, floatLeft, t) + driftX * t);
        rawTop.set(lerp(heroTop, floatTop, t) + driftY * t);

        rawWidth.set(lerp(heroWidth, floatWidth, t));

        rawScale.set(
          lerp(1, 0.98, t) +
            (reduceMotion || isPhone
              ? 0
              : Math.sin(progress * Math.PI * 2) * 0.012)
        );

        const baseX =
          reduceMotion || isPhone
            ? 0
            : Math.sin(progress * Math.PI * 2.1) * 4.5;

        const baseY =
          reduceMotion || isPhone
            ? 0
            : Math.sin(progress * Math.PI * 1.7 + 0.4) * 8.5;

        const baseZ =
          reduceMotion || isPhone
            ? 0
            : Math.sin(progress * Math.PI * 2.6) * 1.8;

        scrollRotation.current = {
          x: baseX,
          y: baseY,
          z: baseZ,
        };

        rawRotateX.set(baseX);
        rawRotateY.set(baseY);
        rawRotateZ.set(baseZ);

        rawOpacity.set(1);

        const nextMode =
          exitProgress > 0.88 ? "floating" : "hero";

        setMode((current) =>
          current === nextMode ? current : nextMode
        );
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (window.innerWidth <= 767) return;

      const element = rootRef.current;

      if (!element || reduceMotion) return;

      const rect = element.getBoundingClientRect();

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        rawRotateX.set(scrollRotation.current.x);
        rawRotateY.set(scrollRotation.current.y);
        return;
      }

      const nx =
        clamp(
          (event.clientX - rect.left) / Math.max(1, rect.width),
          0,
          1
        ) - 0.5;

      const ny =
        clamp(
          (event.clientY - rect.top) / Math.max(1, rect.height),
          0,
          1
        ) - 0.5;

      rawRotateX.set(scrollRotation.current.x - ny * 36);
      rawRotateY.set(scrollRotation.current.y + nx * 48);
    };

    update();

    const heroScene =
      document.querySelector<HTMLElement>(".hero-scene");

    const resizeObserver =
      heroScene && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(update)
        : null;

    if (heroScene) {
      resizeObserver?.observe(heroScene);
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      resizeObserver?.disconnect();

      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [
    rawLeft,
    rawTop,
    rawWidth,
    rawRotateX,
    rawRotateY,
    rawRotateZ,
    rawScale,
    rawOpacity,
    reduceMotion,
  ]);

  // Clear timers.
  useEffect(() => {
    return () => {
      if (waveTimer.current !== null) {
        window.clearTimeout(waveTimer.current);
      }

      if (helloTimer.current !== null) {
        window.clearTimeout(helloTimer.current);
      }
    };
  }, []);

  const imageSource =
    isMobile || reduceMotion
      ? STATIC_AVATAR
      : isWaving
        ? WAVE_AVATAR
        : IDLE_AVATAR;

  return (
    <motion.aside
      ref={rootRef}
      aria-label="Mariam's animated portfolio character"
      className="scroll-companion"
      data-mode={mode}
      style={{
        left,
        top,
        width,
        opacity,
        scale,
        rotateX,
        rotateY,
        rotateZ,
        transformPerspective: 1050,
      }}
    >
      <div
        className="scroll-companion__aura"
        aria-hidden="true"
      />

      <div
        className="scroll-companion__orbit scroll-companion__orbit--one"
        aria-hidden="true"
      />

      <div
        className="scroll-companion__orbit scroll-companion__orbit--two"
        aria-hidden="true"
      />

      <motion.div
        className="scroll-companion__character"
        animate={
          isMobile || reduceMotion
            ? undefined
            : {
                y: [0, -5, 0],
                rotateZ: [0, 0.55, 0, -0.55, 0],
              }
        }
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSource}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="scroll-companion__image"
        />

        <button
          type="button"
          className="scroll-companion__hand-hotspot scroll-companion__hand-hotspot--left"
          onClick={sayHello}
          aria-label="Tap Mariam's left hand to say hello"
          title="Say hello"
        />

        <button
          type="button"
          className="scroll-companion__hand-hotspot scroll-companion__hand-hotspot--right"
          onClick={sayHello}
          aria-label="Tap Mariam's right hand to say hello"
          title="Say hello"
        />
      </motion.div>

      <AnimatePresence>
        {showHello && (
          <motion.div
            className="scroll-companion__hello"
            role="status"
            initial={{
              opacity: 0,
              x: -7,
              y: 7,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: -5,
              y: -3,
              scale: 0.95,
            }}
            transition={{
              type: "spring",
              stiffness: 310,
              damping: 24,
            }}
          >
            Hello! <span aria-hidden="true">✦</span>
          </motion.div>
        )}
      </AnimatePresence>

      {mode === "hero" && !currentSection && (
        <div
          className="scroll-companion__hint"
          aria-hidden="true"
        >
          Tap my hand to say hello
        </div>
      )}

      <AnimatePresence mode="wait">
        {currentSection && (
          <motion.div
            key={currentSection}
            className="scroll-companion__section-label"
            initial={{
              opacity: 0,
              y: -5,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -4,
              scale: 0.96,
            }}
            transition={{
              duration: 0.22,
            }}
            aria-live="polite"
          >
            {currentSection}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}
