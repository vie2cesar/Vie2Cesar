# La Vie de César — site de lancement

Site vitrine premium pour le livre **« La Vie de César »** de **César III**, avec
achat direct de l'eBook par **Stripe Checkout embarqué** (TVA OSS automatique,
livraison du PDF par email) et redirection Amazon pour le broché.

> **Direction artistique** : blanc sur noir pur, ultra-épuré, vibe stoïcienne — fidèle
> à la couverture papier validée (capitales romaines, emblème laurier, filets à losange).
> Typo : **Cinzel** (capitales romaines) **réservé au branding** (hero/couverture, logo, laurier) ;
> **Cormorant Garamond** pour les grands titres & citations ; **EB Garamond** pour le texte courant
> (lecture « intérieur de livre ») ; **Inter** pour les libellés UI. Scène fondatrice : *Le Toit*.

---

## 1. Stack & choix techniques

| Domaine | Choix | Pourquoi |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | Indispensable pour les routes serveur Stripe (clé secrète), le webhook signé et l'envoi d'email. Astro aurait imposé des fonctions serverless bolt-on. |
| Styles | **Tailwind CSS** | Système de design cohérent, purge automatique → CSS minimal. |
| Animations scroll | **GSAP + ScrollTrigger** | Orchestration fine, travail neutralisé hors viewport. |
| Smooth scroll | **Lenis** | Inertie cinématographique, synchronisée avec ScrollTrigger. |
| 3D / parallax | **CSS 3D + SVG monochrome** | Tilt de couverture et champ de lumières en profondeur, maîtrisés et ultra-légers (pas de WebGL superflu). |
| Paiement | **Stripe Checkout embarqué** | PCI géré par Stripe, Apple/Google Pay, TVA auto, sans quitter le site. |
| Email | **Resend** | API minimale, gabarits HTML simples, vérification de domaine rapide, offre gratuite généreuse. |

### Moments « wow »
1. **Hero** — recomposition animée de la couverture ; « CÉSAR » révélé lettre par lettre depuis un masque.
2. **Le Toit** — champ de lumières urbaines minimal (« la ville scintille en contrebas »), parallax au scroll **et** à la souris.
3. **Couverture 3D** — tilt qui suit le curseur, reflet glissant, ombre portée dynamique.
4. **Le fil** — filet blanc fin qui se dessine au scroll, reliant les 5 parties (la trajectoire).
5. **Transitions** — révélations orchestrées et variées ; motifs récurrents (losange ◇, laurier).

Accessibilité & perf : `prefers-reduced-motion` respecté partout, focus clavier visible,
contrastes vérifiés, images en `alt`, SDK Stripe chargé à la demande, polices `display: swap`.

---

## 2. Démarrage local

```bash
npm install
cp .env.example .env.local   # puis remplis les valeurs (voir §4)
npm run dev                  # http://localhost:3000
```

---

## 3. Structure

```
src/
  app/
    layout.tsx            # polices, métadonnées SEO/OG, smooth scroll
    page.tsx              # composition de la page
    globals.css           # design system, reduced-motion, accessibilité
    merci/page.tsx        # confirmation post-paiement (revérifiée côté serveur)
    api/
      checkout/route.ts   # crée la session Checkout embarquée (+ Stripe Tax)
      webhook/route.ts    # vérifie la signature, envoie l'eBook par email
    robots.ts, sitemap.ts, icon.svg
  components/             # Hero, LeToit, CityLights, BookCover, GoldThread (fil blanc),
                          # Divider (◇), Laurel (emblème), Parts, Excerpts, Author, Acquire…
  lib/
    content.ts            # tout le texte éditorial (extrait du livre)
    stripe.ts, email.ts, gsap.ts
public/
  cover.svg              # couverture reconstituée en SVG (fidèle à la couverture papier)
  og.svg                 # visuel de partage (recommandé : exporter en JPG/PNG 1200×630)
```

Le texte du site (avant-propos, prologue « Le Toit », 5 parties + 15 chapitres, citations,
extraits) est **tiré directement du livre**. Il ne reste à fournir que :
- `src/lib/content.ts` : le **prix eBook** (`ebookPrice`, marqué ⚠️) et l'**URL Amazon** (`amazonUrl`, marqué ⚠️).
- *(optionnel)* `public/cover.jpg` si tu préfères un visuel haute définition au SVG reconstitué
  (puis change `src="/cover.svg"` en `src="/cover.jpg"` dans `src/components/BookCover.tsx`).
- *(recommandé)* exporter `public/og.svg` en **JPG/PNG 1200×630** (les réseaux rendent mal le SVG).

---

## 4. Configuration Stripe — pas à pas

### 4.1 Créer le produit et le prix
1. Dashboard Stripe → **Mode test** activé (interrupteur en haut à droite).
2. **Produits → + Ajouter un produit** : nom `La Vie de César — eBook`.
3. Fixe un **prix unique** en **EUR** (ex. 9,99 €), récurrence *Standard / one-off*.
4. Copie l'**ID du prix** (`price_…`) → variable `STRIPE_PRICE_ID_EBOOK`.

### 4.2 Récupérer les clés API
- Dashboard → **Développeurs → Clés API**.
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = clé **publiable** (`pk_test_…`).
- `STRIPE_SECRET_KEY` = clé **secrète** (`sk_test_…`).

### 4.3 Activer la TVA automatique (Stripe Tax)
1. Dashboard → **Plus → Tax** (ou *Paramètres → Tax*) → **Activer**.
2. Renseigne ton **adresse d'origine** et **inscris-toi à l'OSS** si tu vends des
   biens numériques à des particuliers dans l'UE.
3. Catégorie fiscale du produit : choisis **« e-book »** (code `txcd_10302000`)
   sur la fiche produit pour le bon taux.
> Le code active déjà `automatic_tax: { enabled: true }` et collecte l'adresse de
> facturation : la TVA s'applique selon le pays de l'acheteur, sans action manuelle.

### 4.4 Configurer Resend (envoi de l'eBook)
1. Crée un compte sur [resend.com](https://resend.com), génère une **API key** (`re_…`).
2. (Prod) Vérifie ton **domaine** (DKIM/SPF) et règle `EMAIL_FROM` sur une adresse de ce domaine.
   En test, tu peux utiliser `onboarding@resend.dev`.
3. Héberge le **PDF de l'eBook** derrière une URL privée et mets-la dans `EBOOK_DOWNLOAD_URL`.

---

## 5. Tester un paiement en local

Le webhook doit recevoir les événements Stripe. Utilise la CLI Stripe :

```bash
# 1) installe la CLI : https://stripe.com/docs/stripe-cli
stripe login

# 2) redirige les événements vers ta route locale
stripe listen --forward-to localhost:3000/api/webhook
#   → copie le « whsec_… » affiché dans STRIPE_WEBHOOK_SECRET (.env.local)

# 3) lance le site dans un autre terminal
npm run dev
```

Sur la page, clique **Acheter l'eBook** et paie avec une **carte de test** :

| Carte | Numéro | Date | CVC |
|---|---|---|---|
| Succès | `4242 4242 4242 4242` | n'importe quelle date future | 3 chiffres |
| Refus | `4000 0000 0000 0002` | — | — |

Après paiement réussi → redirection vers `/merci`, l'événement
`checkout.session.completed` arrive sur le webhook, et l'email de l'eBook part.

---

## 6. Déploiement (Vercel recommandé)

1. Pousse le repo sur GitHub, importe-le dans **Vercel**.
2. **Settings → Environment Variables** : recopie toutes les variables de `.env.example`
   (mets `NEXT_PUBLIC_SITE_URL` = ton domaine de prod, sans slash final).
3. Déploie.
4. **Webhook de production** : Dashboard Stripe → **Développeurs → Webhooks → + Ajouter** :
   - URL : `https://ton-domaine.com/api/webhook`
   - Événement : `checkout.session.completed`
   - Copie le **secret de signature** (`whsec_…`) → variable `STRIPE_WEBHOOK_SECRET` sur Vercel, puis redeploie.

---

## 7. Passer en LIVE le jour du lancement

1. Bascule le Dashboard Stripe en **Mode live**.
2. Remplace dans les variables d'env de prod :
   - `pk_test_…` → `pk_live_…`
   - `sk_test_…` → `sk_live_…`
   - recrée le **produit/prix** en live → nouveau `STRIPE_PRICE_ID_EBOOK`
   - recrée le **webhook** en live → nouveau `STRIPE_WEBHOOK_SECRET`
3. Vérifie que **Stripe Tax** est activé aussi en mode live.
4. Renseigne la vraie **URL Amazon** (`amazonUrl` dans `src/lib/content.ts`).
5. Teste un vrai achat à petit montant avant d'annoncer.

---

## 8. Sécurité — garde-fous en place
- Clé secrète et secret de webhook **uniquement** en variables d'env (jamais commités ; `.env.local` ignoré par git).
- Signature du webhook **vérifiée** avant tout traitement (corps brut + `constructEvent`).
- Page `/merci` **revérifie** le statut du paiement côté serveur (jamais sur un simple paramètre d'URL).
- Mode **test** par défaut.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
