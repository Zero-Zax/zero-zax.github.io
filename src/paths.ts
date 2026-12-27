// Where pages and files live. The site has real pages (/projects/seize/). The
// private preview is a single page, so there it uses #seize instead.

import { allProjects, type Project } from "./projects";

export const isPreview = import.meta.env.MODE === "preview";

export const asset = (file: string) => import.meta.env.BASE_URL + file;

export const homeHref = isPreview ? "#home" : "/";
/** A part of the home page: projects, technologies or contact. */
export const sectionHref = (id: string) =>
  id === "contact" || isPreview ? `#${id}` : `/#${id}`;
export const projectHref = (project: Project) =>
  isPreview ? `#${project.slug}` : `/projects/${project.slug}/`;

/** The project a page address belongs to, or undefined for the home page. */
export function projectAt(address: string): Project | undefined {
  const slug = isPreview ? address.replace(/^#/, "") : address.match(/^\/projects\/([^/]+)/)?.[1];
  return allProjects.find((project) => project.slug === slug);
}
