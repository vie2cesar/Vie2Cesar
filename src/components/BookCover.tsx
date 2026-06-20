"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { book } from "@/lib/content";

/**
 * WOW #3 — Mise en scène 3D de la couverture.
 * Le livre est rendu en perspective avec une vraie épaisseur (tranche + pages).
 * Il s'incline en suivant le curseur (tilt), une lumière glissante (glare)
 * traverse la couverture, et l'ombre portée se déplace dynamiquement à l'opposé
 * de l'inclinaison. Au repos, une légère oscillation « flottante » l'anime.
 *
 * ⚠️ L'image réelle de couverture se met dans /public/cover.jpg (ou .png).
 *    Tant qu'elle n'existe pas, le composite SVG de secours (/cover.svg)
 *    s'affiche — visuel cohérent avec l'identité, à remplacer.
 */
export default function BookCover() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const card = cardRef.current;
    if (!scene || !card) return;
    if (prefersReducedMotion()) return;

    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
    const glareX = glareRef.current
      ? gsap.quickTo(glareRef.current, "xPercent", { duration: 0.6, ease: "power3" })
      : null;
    const shadowX = shadowRef.current
      ? gsap.quickTo(shadowRef.current, "x", { duration: 0.6, ease: "power3" })
      : null;
    const shadowY = shadowRef.current
      ? gsap.quickTo(shadowRef.current, "y", { duration: 0.6, ease: "power3" })
      : null;

    // Oscillation d'attente.
    const idle = gsap.to(card, {
      rotationY: "+=4",
      rotationX: "-=2",
      duration: 4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    const onMove = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5; // -0.5 → 0.5
      const py = (e.clientY - r.top) / r.height - 0.5;
      idle.pause();
      rotY(px * 26);
      rotX(-py * 20);
      glareX && glareX(px * 120);
      shadowX && shadowX(-px * 40);
      shadowY && shadowY(18 + py * 14);
    };
    const onLeave = () => {
      rotY(0);
      rotX(0);
      glareX && glareX(0);
      shadowX && shadowX(0);
      shadowY && shadowY(24);
      idle.play();
    };

    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerleave", onLeave);
    return () => {
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
      idle.kill();
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className="relative mx-auto w-full max-w-[340px]"
      style={{ perspective: "1400px" }}
    >
      {/* Ombre portée dynamique. */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="absolute left-1/2 top-[58%] -z-10 h-[62%] w-[72%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-2xl"
        style={{ transform: "translate(0px, 24px)" }}
      />

      <div
        ref={cardRef}
        className="relative aspect-[2/3] w-full [transform-style:preserve-3d]"
      >
        {/* Tranche / épaisseur du livre (pages). */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-full w-3 rounded-r-sm bg-gradient-to-r from-bone/40 to-bone-dim/20"
          style={{ transform: "rotateY(90deg) translateZ(168px) translateX(6px)" }}
        />

        {/* Face avant — couverture. */}
        <div className="absolute inset-0 overflow-hidden rounded-sm shadow-2xl ring-1 ring-bone/15 [backface-visibility:hidden]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cover.svg"
            alt={`Couverture du livre « ${book.title} » par ${book.author}`}
            className="h-full w-full select-none object-cover"
            draggable={false}
          />
          {/* Fin liseré clair. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-bone/15"
          />
          {/* Glare — reflet glissant. */}
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-1/2 inset-y-0 bg-gradient-to-r from-transparent via-white/18 to-transparent"
            style={{ transform: "translateX(0%)" }}
          />
        </div>
      </div>
    </div>
  );
}
