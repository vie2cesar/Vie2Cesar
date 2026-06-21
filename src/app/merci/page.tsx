import Link from "next/link";
import type { Metadata } from "next";
import { stripe } from "@/lib/stripe";
import { book } from "@/lib/content";
import TikTokPurchase from "@/components/TikTokPurchase";

export const metadata: Metadata = {
  title: "Merci",
  robots: { index: false, follow: false },
};

/**
 * Page de confirmation après paiement réussi (return_url du Checkout).
 * On revérifie le statut côté serveur à partir du session_id — on ne se fie
 * jamais à un simple paramètre d'URL pour annoncer un paiement réussi.
 */
export default async function MerciPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const sessionId = searchParams.session_id;
  let paid = false;
  let email: string | null = null;
  let amount = 0; // en euros, pour l'événement de conversion TikTok
  let currency = "EUR";

  if (sessionId) {
    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      paid = session.payment_status === "paid";
      email = session.customer_details?.email ?? null;
      amount = (session.amount_total ?? 0) / 100;
      currency = (session.currency ?? "eur").toUpperCase();
    } catch {
      paid = false;
    }
  }

  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <div className="relative mx-auto max-w-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone/5 blur-[120px]"
        />

        {/* Conversion TikTok : déclenchée uniquement si le paiement est confirmé. */}
        {paid && (
          <TikTokPurchase value={amount} currency={currency} contentId="la-vie-de-cesar-ebook" />
        )}

        {paid ? (
          <>
            <p className="eyebrow">Paiement confirmé</p>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-bone-pure sm:text-6xl">
              Le feu est allumé.
            </h1>
            <p className="mt-8 font-body text-lg leading-relaxed text-bone-muted">
              Merci pour votre confiance. Votre exemplaire de{" "}
              <span className="text-bone">« {book.title} »</span> est en route
              {email ? (
                <>
                  {" "}
                  vers <span className="text-bone-pure">{email}</span>
                </>
              ) : null}
              . Vérifiez votre boîte de réception (et les indésirables, au cas où).
            </p>
          </>
        ) : (
          <>
            <p className="eyebrow">Statut en attente</p>
            <h1 className="mt-5 font-serif text-5xl leading-tight text-bone-pure sm:text-6xl">
              Paiement non confirmé
            </h1>
            <p className="mt-8 font-body text-lg leading-relaxed text-bone-muted">
              Nous n'avons pas pu confirmer ce paiement. Si vous avez été débité,
              l'email arrivera sous peu — sinon, vous pouvez réessayer depuis la
              page d'accueil.
            </p>
          </>
        )}

        <Link
          href="/"
          className="mt-12 inline-block border border-bone/40 px-7 py-3.5 caps text-xs text-bone transition-colors duration-300 hover:border-bone hover:bg-bone/5"
        >
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}
