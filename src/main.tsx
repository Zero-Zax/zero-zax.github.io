import { hydrate, render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { flashOnClick, flashSections } from "./flash";
import Home from "./Home";
import ProjectPage from "./ProjectPage";
import { isPreview, projectAt, projectHref } from "./paths";
import { allProjects } from "./projects";
import "./styles.css";

function Page({ address }: { address: string }) {
  const project = projectAt(address);
  return project ? <ProjectPage key={project.slug} project={project} /> : <Home />;
}

/** The preview is one page, so it changes view when the address after # does. */
function Preview() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const change = () => setHash(location.hash);
    addEventListener("hashchange", change);
    return () => removeEventListener("hashchange", change);
  }, []);
  // Contact is on every page, so its link leaves the page as it is.
  const page = useRef(hash);
  if (hash !== "#contact") page.current = hash;
  useEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else scrollTo({ top: 0, behavior: "instant" });
  }, [hash]);
  return <Page address={page.current} />;
}

if (typeof window !== "undefined") {
  flashOnClick();
  const app = document.getElementById("app")!;
  if (isPreview) {
    app.replaceChildren();
    render(<Preview />, app);
  } else {
    hydrate(<Page address={location.pathname} />, app);
  }
  flashSections();
}

/** Runs during the build and writes one HTML file for each page. */
export async function prerender({ url }: { url: string }) {
  const { renderToString } = await import("preact-render-to-string");
  const project = projectAt(url);
  return {
    html: renderToString(<Page address={url} />),
    links: new Set(isPreview ? [] : allProjects.map(projectHref)),
    head: {
      lang: "en",
      title: project ? `${project.name} | Zack Kingston` : "Zack's Portfolio",
      elements: new Set([
        {
          type: "meta",
          props: {
            name: "description",
            content: project
              ? `${project.summary} ${project.intro}`
              : "Zack Kingston's portfolio: Roblox games, apps and developer tools.",
          },
        },
      ]),
    },
  };
}
