import type { Config } from "tailwindcss";

// Tokeny z DESIGN.md
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1200px" } },
    extend: {
      fontFamily: {
        sans: ["Instrument Sans", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque", "Instrument Sans", "sans-serif"],
      },
      colors: {
        sand: "#F3EEE6",
        paver: "#E4DACB",
        stone: "#FBF9F5",
        soil: "#2B231E",
        clay: "#62564E",
        edge: { DEFAULT: "#5A3A2B", dark: "#43291D" },
        pine: "#2F4A3A",
        line: "#D9CDBC",
      },
      boxShadow: { slab: "0 1px 0 #D9CDBC, 0 12px 30px -18px rgba(43,35,30,.35)" },
    },
  },
} satisfies Config;
