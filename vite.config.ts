import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig(({ mode }) => ({
  // Project pages sit in folders of their own, so paths start from the top.
  // "vite build --mode preview" makes a single page that works anywhere.
  base: mode === "preview" ? "./" : "/",
  plugins: [
    preact({ prerender: { enabled: true, renderTarget: "#app" } }),
  ],
}));
