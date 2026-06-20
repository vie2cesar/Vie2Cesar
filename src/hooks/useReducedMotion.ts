"use client";

import { useEffect, useState } from "react";

/**
 * Suit la préférence système « réduire les animations » et réagit aux
 * changements en direct. Renvoie `true` tant que rien n'est mesuré (SSR),
 * non — on part sur `false` puis on corrige au montage pour éviter un flash.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
