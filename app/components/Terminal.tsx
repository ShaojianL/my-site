"use client";

import { useEffect, useState } from "react";

const MESSAGE = "Hi, I'm Shaojian Liang. Solving problems is magic to me.";
const TYPING_INTERVAL_MS = 70;

export default function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const timer = setInterval(
      () => {
        setVisibleCount((count) => {
          if (count >= MESSAGE.length) {
            clearInterval(timer);
            return count;
          }
          return reduceMotion ? MESSAGE.length : count + 1;
        });
      },
      reduceMotion ? 0 : TYPING_INTERVAL_MS,
    );

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="terminal">
      <p className="terminal-text" aria-label={MESSAGE}>
        <span aria-hidden="true">
          <span className="terminal-prompt">$ </span>
          {MESSAGE.slice(0, visibleCount)}
          <span className="terminal-cursor" />
        </span>
      </p>
    </main>
  );
}
