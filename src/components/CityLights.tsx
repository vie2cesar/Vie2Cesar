"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * WOW #2 (réinterprété, minimal & monochrome) — la ville vue du toit.
 * « En contrebas, la ville scintillait de ces milliers de lumières… »
 * Au lieu d'une skyline chargée, un champ épuré de points blancs (les lumières)
 * réparti en deux plans de profondeur, qui scintillent et réagissent avec un
 * léger parallax au scroll et à la souris. Rien d'autre. Très stoïcien.
 */

function makeRng(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pt = { x: number; y: number; r: number; o: number; d: number };

function field(seed: number, count: number, yStart: number): Pt[] {
  const rng = makeRng(seed);
  return Array.from({ length: count }).map(() => {
    // Plus on descend, plus les lumières sont denses (la ville sous le toit).
    const y = yStart + Math.pow(rng(), 0.7) * (100 - yStart);
    return {
      x: rng() * 100,
      y,
      r: 0.08 + rng() * 0.22,
      o: 0.18 + rng() * 0.55,
      d: rng() * 6,
    };
  });
}

export default function CityLights() {
  const rootRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<SVGGElement>(null);
  const nearRef = useRef<SVGGElement>(null);

  const far = useMemo(() => field(13, 120, 52), []);
  const near = useMemo(() => field(41, 70, 64), []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mk = (el: Element | null, dist: number) =>
        el &&
        gsap.to(el, {
          yPercent: dist,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        });
      mk(farRef.current, 8);
      mk(nearRef.current, 18);
    }, root);

    const qx = [
      farRef.current && { s: gsap.quickTo(farRef.current, "x", { duration: 1, ease: "power3" }), a: 5 },
      nearRef.current && { s: gsap.quickTo(nearRef.current, "x", { duration: 1, ease: "power3" }), a: 11 },
    ];
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      qx.forEach((q) => q && q.s(-nx * q.a));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="cityFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="1" />
            <stop offset="45%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g ref={farRef} fill="#FFFFFF">
          {far.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.r}
              style={{ opacity: p.o }}
              className="animate-twinkle"
            >
              <animate
                attributeName="opacity"
                values={`${p.o};${p.o * 0.25};${p.o}`}
                dur={`${4 + p.d}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>
        <g ref={nearRef} fill="#FFFFFF">
          {near.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r * 1.4} style={{ opacity: p.o }} />
          ))}
        </g>

        {/* Fondu vers le noir en haut, pour que les lumières restent « en contrebas ». */}
        <rect x="0" y="0" width="100" height="100" fill="url(#cityFade)" />
      </svg>
    </div>
  );
}
