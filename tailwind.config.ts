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
        panel: color("panel"),
        ink: color("ink"),
        soft: color("soft"),
        line: color("line"),
        chip: color("chip"),
        accent: color("accent"),
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      keyframes: {
        rise: {
          from: { transform: "translateY(12px)", opacity: "0" },
          to: { transform: "none", opacity: "1" },
        },
      },
      animation: { rise: "rise .5s ease-out both" },
    },
  },
  plugins: [],
} as Config;
