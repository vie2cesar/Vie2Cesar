import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { sendEbookEmail } from "@/lib/email";

/**
 * POST /api/webhook  — endpoint webhook Stripe.
 *
 * Écoute `checkout.session.completed` et déclenche l'envoi de l'ebook par email.
 *
 * SÉCURITÉ : la signature `Stripe-Signature` est vérifiée avec le secret de
 * webhook AVANT tout traitement. On lit le corps BRUT (req.text()) car la
 * vérification de signature l'exige — d'où runtime Node + pas de parsing JSON
 * préalable.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");

  if (!webhookSecret || !signature) {
    return NextResponse.json({ error: "Signature ou secret manquant." }, { status: 400 });
  }

  const rawBody = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error("[webhook] signature invalide:", err);
    return NextResponse.json({ error: "Signature invalide." }, { status: 400 });
  }

  // Traitement de l'événement de paiement réussi.
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // On ne livre que si le paiement est bien réglé.
    if (session.payment_status === "paid") {
      const email = session.customer_details?.email ?? session.customer_email ?? null;
      const name = session.customer_details?.name ?? undefined;

      if (email) {
        try {
          await sendEbookEmail(email, name);
          console.log(`[webhook] eBook envoyé à ${email}`);
        } catch (err) {
          // On renvoie 500 pour que Stripe réessaie l'envoi du webhook.
          console.error("[webhook] échec envoi email:", err);
          return NextResponse.json({ error: "Envoi email échoué." }, { status: 500 });
        }
      } else {
        console.warn("[webhook] aucune adresse email sur la session", session.id);
      }
    }
  }

  // Accusé de réception : indispensable pour que Stripe cesse de réessayer.
  return NextResponse.json({ received: true });
}
