"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  /** Décalage entre enfants directs (effet « orchestré »). 0 = un seul bloc. */
  stagger?: number;
  /** Sens d'arrivée. */
  y?: number;
  /** Délai avant démarrage. */
  delay?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

/**
 * Révélation au scroll, orchestrée et cohérente sur tout le site.
 * - Anime les enfants directs en cascade si `stagger > 0`, sinon le bloc entier.
 * - Hors viewport : aucun travail GSAP (ScrollTrigger ne déclenche qu'à l'entrée).
 * - prefers-reduced-motion : contenu affiché immédiatement, sans animation.
 */
export default function Reveal({
  children,
  stagger = 0,
  y = 28,
  delay = 0,
  className,
  as = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as any;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.classList.remove("reveal-init");
      return;
    }

    const targets = stagger > 0 ? Array.from(el.children) : [el];
    gsap.set(targets, { opacity: 0, y });
    el.classList.remove("reveal-init");

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        stagger: stagger || 0,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [stagger, y, delay]);

  return (
    <Tag ref={ref} className={`reveal-init ${className ?? ""}`}>
      {children}
    </Tag>
  );
}
