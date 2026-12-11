"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "portfolio-intro-seen";

type Phase = "idle" | "leaving" | "done";

/**
 * The opening beat: her name resolves, the veil lifts, the hero is there.
 *
 * The veil is part of the server-rendered page, and the small script in the
 * layout adds `intro-play` to <html> before the body paints, so the veil is the
 * first thing on screen and the site never flashes before it. Without that
 * class (returning visitor this session, reduced motion, or no JavaScript at
 * all) the CSS keeps the veil hidden and nothing blocks the page.
 */
export default function IntroVeil() {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    const root = document.documentElement;

    if (!root.classList.contains("intro-play")) {
      setPhase("done");
      return;
    }

    let leaveTimer = 0;
    let doneTimer = 0;

    const finish = (delay: number) => {
      window.clearTimeout(doneTimer);
      doneTimer = window.setTimeout(() => {
        root.classList.remove("intro-play");
        setPhase("done");
      }, delay);
    };

    leaveTimer = window.setTimeout(() => {
      setPhase("leaving");
      finish(300);
    }, 780);

    const skip = () => {
      window.clearTimeout(leaveTimer);
      setPhase("leaving");
      finish(260);
    };

    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div aria-hidden="true" className={`intro-veil${phase === "leaving" ? " is-leaving" : ""}`}>
      <div className="intro-veil__inner">
        <p className="intro-veil__name">Mariam <span>Nabil</span></p>
        <span className="intro-veil__rule" />
      </div>
    </div>
  );
}
