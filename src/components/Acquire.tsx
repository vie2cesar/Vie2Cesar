"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Reveal from "./Reveal";
import Divider from "./Divider";
import { book } from "@/lib/content";

// La modale Stripe (et le SDK) ne sont chargés que lorsqu'on en a besoin.
const CheckoutModal = dynamic(() => import("./CheckoutModal"), { ssr: false });

/**
 * Section finale « Se procurer ».
 * - eBook : paiement direct sur le site via Stripe Checkout embarqué.
 * - Broché : redirection vers Amazon (impression + expédition gérées par eux).
 */
export default function Acquire() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <section id="acquerir" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="container-px">
        <Reveal stagger={0.1} className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Se procurer</p>
          <h2 className="mt-4 font-serif text-5xl leading-tight text-bone-pure sm:text-6xl">
            Construis ta propre
            <br />
            Vie de César
          </h2>
          <Divider className="my-9" />
          <p className="font-serif text-xl italic text-bone-muted">
            Le livre existe en deux formes. À toi de choisir par où tu commences.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-3xl gap-px overflow-hidden border border-bone/15 bg-bone/15 md:grid-cols-2">
          {/* eBook — Stripe */}
          <Reveal>
            <div className="flex h-full flex-col bg-ink p-8 sm:p-10">
              <p className="caps text-[0.62rem] text-bone-dim">Format numérique</p>
              <h3 className="mt-3 font-serif text-3xl text-bone-pure">eBook · PDF</h3>
              <p className="mt-3 font-body text-lg text-bone-muted">
                Livraison immédiate par email après paiement. Lisible partout.
              </p>
              <p className="mt-8 font-serif text-5xl text-bone-pure">{book.ebookPrice}</p>
              <button
                type="button"
                onClick={() => {
                  // Événement TikTok : entrée dans le tunnel de paiement.
                  (window as any).ttq?.track?.("InitiateCheckout", {
                    value: 9.99,
                    currency: "EUR",
                    content_type: "product",
                    contents: [
                      {
                        content_id: "la-vie-de-cesar-ebook",
                        content_name: "La Vie de Cesar - eBook",
                        quantity: 1,
                        price: 9.99,
                      },
                    ],
                  });
                  setCheckoutOpen(true);
                }}
                className="mt-6 w-full rounded-none bg-bone-pure px-6 py-4 caps text-xs text-ink transition-colors duration-300 hover:bg-bone focus-visible:outline-none"
              >
                Acheter l'eBook
              </button>
              <p className="mt-3 text-center text-xs text-bone-dim">
                Paiement sécurisé · Carte, Apple&nbsp;Pay, Google&nbsp;Pay
              </p>
            </div>
          </Reveal>

          {/* Broché — Amazon */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col bg-ink p-8 sm:p-10">
              <p className="caps text-[0.62rem] text-bone-dim">Format papier</p>
              <h3 className="mt-3 font-serif text-3xl text-bone-pure">Broché</h3>
              <p className="mt-3 font-body text-lg text-bone-muted">
                Imprimé et expédié par Amazon. L'objet, entre les mains.
              </p>
              <p className="mt-8 font-serif text-5xl text-bone-muted">Sur Amazon</p>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full rounded-none border border-bone/40 px-6 py-4 text-center caps text-xs text-bone transition-colors duration-300 hover:border-bone hover:bg-bone/5"
              >
                Commander le broché
              </a>
              <p className="mt-3 text-center text-xs text-bone-dim">
                Redirection vers la fiche Amazon
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {checkoutOpen && <CheckoutModal onClose={() => setCheckoutOpen(false)} />}
    </section>
  );
}
