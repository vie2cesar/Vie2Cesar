import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Noir profond — la page. Surtout du noir pur, nuances minimes pour la profondeur.
        ink: {
          DEFAULT: "#000000",
          950: "#000000",
          900: "#050505",
          800: "#0A0A0A",
          700: "#111111",
        },
        // Écriture blanche — du blanc franc aux gris pour la hiérarchie.
        bone: {
          DEFAULT: "#F4F3F1", // blanc chaud (texte courant)
          pure: "#FFFFFF", // titres
          muted: "#A8A7A3", // secondaire
          dim: "#6B6A66", // tertiaire / légendes
          faint: "#3A3A38", // filets, bordures
        },
      },
      fontFamily: {
        // Capitales romaines classiques — RÉSERVÉ au branding (hero, logo, laurier).
        display: ["var(--font-cinzel)", "Times New Roman", "serif"],
        // Serif littéraire — grands titres de section et citations.
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        // Serif de labeur — texte courant lisible (« intérieur de livre »). Défaut du body.
        body: ["var(--font-eb)", "Georgia", "serif"],
        // Petits libellés fonctionnels / UI / nav.
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.32em",
        widest3: "0.45em",
      },
      maxWidth: {
        prose: "62ch",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.12" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        twinkle: "twinkle 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
