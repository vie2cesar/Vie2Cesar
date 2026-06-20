"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

/**
 * Barre de navigation fixe. Transparente sur le hero, fond noir « verre » dès
 * que l'on défile. Entièrement opérable au clavier. Capitales romaines espacées.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "glass" : "border-b border-transparent"
      }`}
    >
      <nav
        className="container-px flex h-16 items-center justify-between"
        aria-label="Navigation principale"
      >
        <a
          href="#toit"
          className="font-display text-sm uppercase tracking-widest2 text-bone-pure transition-opacity hover:opacity-70"
        >
          La Vie de César
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {nav.slice(0, -1).map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="link-underline font-sans text-xs uppercase tracking-widest2 text-bone-muted transition-colors hover:text-bone"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#acquerir"
          className="hidden border border-bone/40 px-5 py-2 font-sans text-xs uppercase tracking-widest2 text-bone transition-colors duration-300 hover:border-bone hover:bg-bone/5 lg:inline-block"
        >
          Se procurer
        </a>

        {/* Menu mobile. */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-10 w-10 items-center justify-center text-bone lg:hidden"
        >
          <span className="text-lg">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="glass border-t border-bone/10 lg:hidden">
          <ul className="container-px flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-2 py-3 font-sans text-xs uppercase tracking-widest2 text-bone-muted transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
