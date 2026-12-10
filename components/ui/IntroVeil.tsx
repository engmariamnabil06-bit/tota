"use client";

import { useEffect, useState } from "react";

const SESSION_KEY = "portfolio-intro-seen";

/**
 * A short opening beat: her name resolves, the veil lifts, the hero is there.
 * Rendered only from the browser, after the page has already painted, so the
 * document itself never depends on it: no crawler, no-JS visitor or failed
 * script ever sees a hidden page. Skipped for reduced motion and for anyone
 * who has already seen it in this session.
 */
export default function IntroVeil() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduceMotion) return;

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode: the intro simply plays again next time */
    }

    setVisible(true);

    let doneTimer = 0;
    const finish = (delay: number) => {
      window.clearTimeout(doneTimer);
      doneTimer = window.setTimeout(() => setVisible(false), delay);
    };

    const leaveTimer = window.setTimeout(() => {
      setLeaving(true);
      finish(300);
    }, 780);

    const skip = () => {
      window.clearTimeout(leaveTimer);
      setLeaving(true);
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

  if (!visible) return null;

  return (
    <div aria-hidden="true" className={`intro-veil${leaving ? " is-leaving" : ""}`}>
      <div className="intro-veil__inner">
        <p className="intro-veil__name">Mariam <span>Nabil</span></p>
        <span className="intro-veil__rule" />
      </div>
    </div>
  );
}
