import type { Config } from "tailwindcss";

// The colors are set in src/styles.css, once for light and once for dark.
const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ground: color("ground"),
        raised: color("raised"),
        ink: color("ink"),
        soft: color("soft"),
        line: color("line"),
        // The same in light and dark, for the top bar, footer and pictures.
        black: "#0c0b09",
        cream: { DEFAULT: "#fce0ae", bright: "#ffecca", dim: "#9a8b72" },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
} as Config;
