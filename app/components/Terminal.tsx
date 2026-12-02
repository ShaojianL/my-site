"use client";

import { useEffect, useState } from "react";

export const TERMINAL_MESSAGE =
  "Build to the specification - turning every documented requirement into exactly what the software delivers.";
const TYPING_INTERVAL_MS = 70;

export default function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCount((count) => {
        if (count >= TERMINAL_MESSAGE.length) {
          clearInterval(timer);
          return count;
        }
        return count + 1;
      });
    }, TYPING_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="terminal" aria-hidden="true">
      <p className="terminal-text">
        <span className="terminal-prompt">$ </span>
        {TERMINAL_MESSAGE.slice(0, visibleCount)}
        <span className="terminal-cursor" />
      </p>
    </div>
  );
}
