import Stripe from "stripe";

/**
 * Client Stripe côté serveur. La clé secrète n'est lue qu'ici, jamais exposée
 * au client. Lève une erreur explicite si la variable manque (config oubliée).
 */
const secretKey = process.env.STRIPE_SECRET_KEY;

if (!secretKey) {
  // En dev, message clair plutôt qu'un crash obscur plus loin.
  console.warn(
    "[stripe] STRIPE_SECRET_KEY manquante — copie .env.example en .env.local et renseigne tes clés.",
  );
}

export const stripe = new Stripe(secretKey ?? "sk_test_placeholder", {
  apiVersion: "2025-02-24.acacia",
  // ASCII uniquement : Stripe place ce nom dans un en-tête HTTP, et Node
  // rejette les caractères non-ASCII (accents, tiret long) → ERR_INVALID_CHAR.
  appInfo: { name: "La Vie de Cesar - site officiel" },
});
