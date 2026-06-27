import type { Config } from "tailwindcss";
import { palette } from "./src/config/theme";

/**
 * Configuracao do Tailwind.
 *
 * A paleta da marca e a UNICA fonte de verdade das cores e vem de
 * `src/config/theme.ts`. Assim, ao revender o template para outro cliente,
 * voce altera apenas aquele arquivo e toda a UI se atualiza (classes como
 * `bg-brand`, `text-brand`, `bg-blush`, etc.).
 */
const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: palette.brand,
          dark: palette.brandDark,
        },
        blush: {
          DEFAULT: palette.blush,
          light: palette.blushLight,
        },
        graphite: palette.graphite,
        muted: palette.muted,
        whatsapp: palette.whatsapp,
        gold: palette.gold,
        support: palette.support,
      },
      fontFamily: {
        sans: ["Jost", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
      },
      letterSpacing: {
        eyebrow: "0.33em",
      },
    },
  },
  plugins: [],
};

export default config;
