import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

/**
 * POST /api/checkout
 * Crée une session Stripe Checkout en mode EMBARQUÉ (ui_mode: "embedded")
 * et renvoie le client_secret au client, qui monte le formulaire dans la page.
 *
 * - Stripe Tax activé (automatic_tax) → TVA OSS calculée selon le pays.
 * - Adresse de facturation collectée (obligatoire pour la TVA des biens
 *   numériques dans l'UE).
 * - La clé secrète reste côté serveur.
 */

export const runtime = "nodejs"; // Stripe SDK requiert le runtime Node.

export async function POST() {
  const priceId = process.env.STRIPE_PRICE_ID_EBOOK;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  if (!priceId) {
    return NextResponse.json(
      { error: "STRIPE_PRICE_ID_EBOOK manquant (voir README)." },
      { status: 500 },
    );
  }

  try {
    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],

      // TVA automatique (Stripe Tax doit être activé dans le Dashboard).
      automatic_tax: { enabled: true },
      // Requis pour localiser l'acheteur et appliquer la bonne TVA.
      billing_address_collection: "required",

      // Permet d'envoyer l'ebook à la bonne adresse depuis le webhook.
      customer_creation: "always",

      // Retour dans l'univers du site après paiement réussi.
      return_url: `${siteUrl}/merci?session_id={CHECKOUT_SESSION_ID}`,

      // Métadonnée utile côté webhook / suivi.
      metadata: { product: "ebook-la-vie-de-cesar" },
    });

    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (err) {
    console.error("[checkout] erreur création session:", err);
    return NextResponse.json(
      { error: "Création de la session de paiement impossible." },
      { status: 500 },
    );
  }
}
