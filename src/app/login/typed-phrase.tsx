"use client";

import { useEffect, useState } from "react";
import styles from "./login.module.css";

const PHRASES = [
  "review AI-coded books.",
  "reconcile in minutes.",
  "close the month with AI.",
  "sign off with confidence.",
];

const TYPE_MS = 65;
const HOLD_TICKS = 28; // ~1.8s pause on a finished phrase

/** Types and deletes each phrase in turn. Starts fully typed so the server render and no-JS view read well. */
export function TypedPhrase() {
  const [state, setState] = useState({ p: 0, n: PHRASES[0].length, hold: HOLD_TICKS, deleting: false });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setState((s) => {
        const phrase = PHRASES[s.p];
        if (s.hold > 0) return { ...s, hold: s.hold - 1 };
        if (!s.deleting && s.n < phrase.length) return { ...s, n: s.n + 1 };
        if (!s.deleting) return { ...s, deleting: true, hold: HOLD_TICKS };
        if (s.n > 0) return { ...s, n: s.n - 1 };
        return { p: (s.p + 1) % PHRASES.length, n: 0, hold: 4, deleting: false };
      });
    }, TYPE_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <span aria-hidden="true">
      <span className={styles.gradientText}>{PHRASES[state.p].slice(0, state.n)}</span>
      <span className={styles.caret} />
    </span>
  );
}
