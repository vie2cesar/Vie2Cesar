"use client";

import { useEffect } from "react";

/**
 * Déclenche l'événement de conversion TikTok `CompletePayment` une fois, sur la
 * page de confirmation, quand le paiement est confirmé. C'est CET événement que
 * TikTok Ads utilise pour optimiser les campagnes vers l'achat et mesurer le ROAS.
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
    const ttq = (window as any).ttq;
    if (!ttq) return;
    ttq.track("CompletePayment", {
      value,
      currency,
      contents: [{ content_id: contentId, content_type: "product", content_name: "La Vie de Cesar - eBook" }],
    });
  }, [value, currency, contentId]);

  return null;
}
