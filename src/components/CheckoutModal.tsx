"use client";

import { useCallback, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";

/**
 * Stripe Checkout EMBARQUÉ — le paiement se fait dans une modale sur le site,
 * sans redirection brutale. Stripe gère la conformité PCI, Apple Pay / Google
 * Pay, la validation de carte et la TVA (Stripe Tax, activée côté serveur).
 *
 * La clé publiable est exposable côté client (c'est son rôle). La clé secrète
 * reste exclusivement sur la route serveur /api/checkout.
 */

// `loadStripe` est appelé hors composant pour ne pas recréer l'objet à chaque rendu.
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
);

export default function CheckoutModal({ onClose }: { onClose: () => void }) {
  // Récupère le client_secret auprès de notre route serveur.
  const fetchClientSecret = useCallback(async () => {
    const res = await fetch("/api/checkout", { method: "POST" });
    if (!res.ok) throw new Error("Impossible de créer la session de paiement.");
    const data = await res.json();
    return data.clientSecret as string;
  }, []);

  // Fermeture au clavier (Échap) + blocage du scroll de fond.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Paiement sécurisé"
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/85 px-4 py-10 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl border border-bone/20 bg-ink-800 p-1 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <p className="caps text-xs text-bone-pure">Paiement sécurisé</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-full text-bone-muted transition-colors hover:bg-ink-700 hover:text-bone"
          >
            ✕
          </button>
        </div>

        {/* Conteneur Checkout : fond clair imposé par Stripe, encadré dans notre univers. */}
        <div className="overflow-hidden bg-white">
          <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        </div>

        <p className="px-5 py-4 text-center text-xs text-bone-dim">
          Paiement chiffré par Stripe · TVA calculée automatiquement selon votre pays.
        </p>
      </div>
    </div>
  );
}
