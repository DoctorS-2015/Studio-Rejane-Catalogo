import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/pages/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        brown: "var(--color-brown)",
        gold: "var(--color-gold)",
        goldText: "var(--color-gold-text)",
        nude: "var(--color-nude)",
        champagne: "var(--color-champagne)",
        sand: "var(--color-sand)",
        cream: "var(--color-cream)",
        line: "var(--color-line)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(52, 37, 31, 0.08)",
        card: "0 10px 30px rgba(52, 37, 31, 0.06)"
      },
      borderRadius: {
        luxury: "1.5rem"
      }
    }
  },
  plugins: []
};

export default config;
