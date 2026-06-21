"use client";

import { useEffect } from "react";

/**
 * Déclenche l'événement de conversion TikTok `Purchase` une fois, sur la page de
 * confirmation, quand le paiement est confirmé. C'est CET événement que TikTok
 * Ads utilise pour optimiser les campagnes vers l'achat et mesurer le ROAS.
 *
 * Note : `Purchase` est le nom standard actuel (2025+) ; il remplace l'ancien
 * `CompletePayment`. On attend que le pixel (window.ttq) soit prêt avant
 * d'émettre, pour ne jamais rater une conversion à cause d'une course de chargement.
 */
export default function TikTokPurchase({
  value,
  currency,
  contentId,
}: {
  value: number;
  currency: string;
  contentId: string;
}) {
  useEffect(() => {
    let tries = 0;
    let done = false;

    const fire = () => {
      const ttq = (window as any).ttq;
      if (ttq && typeof ttq.track === "function") {
        ttq.track("Purchase", {
          value,
          currency,
          content_type: "product",
          contents: [
            {
              content_id: contentId,
              content_name: "La Vie de Cesar - eBook",
              quantity: 1,
              price: value,
            },
          ],
        });
        return true;
      }
      return false;
    };

    if (fire()) return;
    // Le pixel n'est pas encore prêt : on réessaie brièvement (jusqu'à ~5 s).
    const id = setInterval(() => {
      tries += 1;
      if (done) return;
      if (fire() || tries > 25) {
        done = true;
        clearInterval(id);
      }
    }, 200);

    return () => clearInterval(id);
  }, [value, currency, contentId]);

  return null;
}
