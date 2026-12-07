/** @type {import('tailwindcss').Config} */
import { heroui } from "@heroui/react";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
      },
      colors: {
        transparent: "transparent",
        "brand-primary": {
          100: "#FACB0F",
          200: "#FFE3A5",
          300: "#FFFAEC",
          400: "#FFAD32",
        },
        "brand-white": {
          100: "#FFFFFF",
          200: "#E2E2E2",
          300: "#F6F6F6",
          400: "#F5F7F9",
        },
        "brand-black": "#000000",
        "brand-grey": "#475569",
        "brand-red": "#FF5722",
        "brand-blue": "#E3E7E8",
        "brand-secondary": "#FFFFFF1A",
        "brand-black2": "#00000014",
        "brand-black3": "#020617",
        "brand-orange": "#461B04",
        "brand-text-primary": "#9EA2AD",
        "brand-grey-state": "#EEEEEE",
        "brand-border": "#EDEDED",
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      // Focus rings and selected controls (radios, checkboxes, switches) use
      // Night Market Ink, per DESIGN.md; marigold stays for the main action.
      themes: {
        light: {
          colors: {
            focus: "#020617",
            primary: { DEFAULT: "#020617", foreground: "#FFFFFF" },
            // HeroUI's helper text (descriptions, counters) uses 400; its
            // default zinc is 2.6:1 on white. Slate 500 meets 4.5:1.
            foreground: { 400: "#64748B" },
          },
        },
      },
    }),
  ],
};
