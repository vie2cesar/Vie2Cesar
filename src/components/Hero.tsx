"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { book } from "@/lib/content";
import Divider from "./Divider";
import Laurel from "./Laurel";

/**
 * WOW #1 — Ouverture cinématographique qui recompose la couverture du livre.
 * Le mot « CÉSAR » se révèle lettre par lettre depuis un masque ; le reste de
 * la composition (bandeau, filets, laurier, sous-titre, auteur) s'enchaîne dans
 * une timeline orchestrée. Blanc sur noir, capitales romaines, vibe stoïcienne.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const q = gsap.utils.selector(el);

    if (prefersReducedMotion()) {
      gsap.set(q("[data-fade]"), { opacity: 1, y: 0 });
      gsap.set(q(".cesar-letter"), { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(q("[data-fade]"), { opacity: 0, y: 18 });
      gsap.set(q(".cesar-letter"), { yPercent: 120 });

      const tl = gsap.timeline({ delay: 0.3, defaults: { ease: "power3.out" } });
      tl.to(q(".hero-tagline"), { opacity: 1, y: 0, duration: 1.1 }, 0)
        .to(q(".hero-div-1"), { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
        .to(q(".hero-pretitle"), { opacity: 1, y: 0, duration: 0.9 }, "-=0.4")
        .to(
          q(".cesar-letter"),
          { yPercent: 0, duration: 1.3, stagger: 0.1, ease: "expo.out" },
          "-=0.3",
        )
        .to(q(".hero-div-2"), { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
        .to(q(".hero-laurel"), { opacity: 1, y: 0, duration: 1 }, "-=0.4")
        .to(q(".hero-subtitle"), { opacity: 1, y: 0, duration: 1 }, "-=0.6")
        .to(q(".hero-author"), { opacity: 1, y: 0, duration: 0.9 }, "-=0.7")
        .to(q(".hero-cue"), { opacity: 1, y: 0, duration: 0.9 }, "-=0.4");
    }, el);

    return () => ctx.revert();
  }, []);

  const letters = "CÉSAR".split("");

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      {/* Vignette très discrète pour la profondeur (pas de noir plat absolu). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 38%, #0c0c0c 0%, #050505 45%, #000000 80%)",
        }}
      />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        {/* Bandeau haut */}
        <p
          data-fade
          className="hero-tagline font-display text-[0.72rem] uppercase leading-[2] tracking-widest2 text-bone-muted sm:text-sm"
        >
          {book.coverTagline[0]}
          <br />
          {book.coverTagline[1]}
        </p>

        <div data-fade className="hero-div-1 my-9">
          <Divider />
        </div>

        {/* Titre */}
        <h1 className="flex flex-col items-center">
          <span className="sr-only">{book.title}</span>
          <span
            data-fade
            aria-hidden="true"
            className="hero-pretitle font-display text-base uppercase tracking-widest3 text-bone sm:text-xl"
          >
            La Vie de
          </span>
          <span
            aria-hidden="true"
            className="mt-3 flex justify-center sm:mt-4"
          >
            {letters.map((l, i) => (
              <span key={i} className="block overflow-hidden">
                <span className="cesar-letter block font-display text-[clamp(3.5rem,17vw,9rem)] font-medium leading-none tracking-[0.06em] text-bone-pure">
                  {l}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div data-fade className="hero-div-2 my-9">
          <Divider />
        </div>

        {/* Laurier */}
        <div data-fade className="hero-laurel">
          <Laurel size={70} />
        </div>

        {/* Sous-titre */}
        <p
          data-fade
          className="hero-subtitle mt-9 font-display text-[0.72rem] uppercase leading-[2] tracking-widest2 text-bone-muted sm:text-sm"
        >
          {book.subtitle}
        </p>

        <div data-fade className="hero-author mt-7 flex flex-col items-center">
          <span aria-hidden="true" className="mb-5 block h-px w-10 bg-bone/30" />
          <span className="font-display text-sm uppercase tracking-widest3 text-bone-pure sm:text-base">
            {book.author}
          </span>
        </div>
      </div>

      {/* Indice de scroll */}
      <a
        href="#toit"
        data-fade
        className="hero-cue absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.62rem] uppercase tracking-widest2 text-bone-dim transition-colors hover:text-bone"
      >
        <span className="flex flex-col items-center gap-2">
          Entrer
          <span className="inline-block h-8 w-px bg-bone/30" />
        </span>
      </a>
    </section>
  );
}
