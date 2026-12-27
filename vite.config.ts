import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

export default defineConfig({
  // Relative paths, so the site works on its own domain and on github.io.
  base: "./",
  plugins: [
    preact({ prerender: { enabled: true, renderTarget: "#app" } }),
  ],
});
