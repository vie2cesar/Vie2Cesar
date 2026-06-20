import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, EB_Garamond, Inter } from "next/font/google";
import { book } from "@/lib/content";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Capitales romaines classiques — identité de la couverture (vibe stoïcienne).
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

// Serif littéraire à fort contraste — grands titres et citations.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Serif de labeur — texte courant, pensé pour la lecture (« intérieur de livre »).
const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-eb",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const description =
  "Manifeste pour ceux qui refusent une vie ordinaire. La trajectoire d'un homme qui choisit de construire son destin plutôt que de le subir. eBook & broché.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${book.title} — ${book.subtitle}`,
    template: `%s — ${book.title}`,
  },
  description,
  authors: [{ name: book.author }],
  keywords: [
    "La Vie de César",
    "César III",
    "développement personnel",
    "manifeste",
    "livre",
    "ebook",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "book",
    locale: "fr_FR",
    url: siteUrl,
    siteName: book.title,
    title: `${book.title} — ${book.subtitle}`,
    description,
    images: [
      {
        url: "/og.svg", // ⚠️ remplace par un vrai visuel JPG/PNG 1200×630 (les réseaux rendent mal le SVG)
        width: 1200,
        height: 630,
        alt: `Couverture de « ${book.title} » par ${book.author}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${book.title} — ${book.subtitle}`,
    description,
    images: ["/og.svg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${cinzel.variable} ${cormorant.variable} ${ebGaramond.variable} ${inter.variable}`}
    >
      <body>
        {/* Lien d'évitement — accessibilité clavier. */}
        <a
          href="#manifeste"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink-700 focus:px-4 focus:py-2 focus:text-bone"
        >
          Aller au contenu
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
