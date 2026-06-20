"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * WOW #4 — Le « fil conducteur ».
 * Un filet blanc fin qui se dessine progressivement le long du scroll, reliant
 * les cinq parties comme les étapes d'un chemin. Écho au thème de la trajectoire
 * patiente (« pierre après pierre »). Monochrome, sobre, presque invisible au
 * repos. Caché aux lecteurs d'écran (purement décoratif).
 */
export default function GoldThread() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const wrap = wrapRef.current;
    if (!path || !wrap) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;

    if (prefersReducedMotion()) {
      path.style.strokeDashoffset = "0";
      return;
    }

    path.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top 70%",
          end: "bottom 85%",
          scrub: 1,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden md:block"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="threadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
          </linearGradient>
          <filter id="threadGlow" x="-200%" y="-50%" width="500%" height="200%">
            <feGaussianBlur stdDeviation="0.9" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Tracé sinueux : le « chemin » qui serpente à travers le manifeste. */}
        <path
          ref={pathRef}
          d="M50 0 C 30 120, 70 240, 50 360 C 30 480, 72 600, 50 720 C 32 840, 60 940, 50 1000"
          stroke="url(#threadGrad)"
          strokeWidth="1"
          strokeLinecap="round"
          filter="url(#threadGlow)"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
