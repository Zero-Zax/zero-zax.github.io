import { hydrate } from "preact";
import Home from "./Home";
import "./styles.css";

if (typeof window !== "undefined") {
  hydrate(<Home />, document.getElementById("app")!);
}

/** Runs during the build, so the page has its content before any script loads. */
export async function prerender() {
  const { renderToString } = await import("preact-render-to-string");
  return { html: renderToString(<Home />) };
}
