// Small pieces shared by the project list, the pop-ups and the project pages.

import type { ComponentChildren } from "preact";
import { asset } from "./paths";
import type { Project } from "./projects";

const button = "inline-flex items-center px-4 py-2.5 border font-mono text-sm font-semibold";
export const primaryButton =
  `${button} border-ink bg-ink text-ground hover:bg-transparent hover:text-ink`;
export const plainButton = `${button} border-soft hover:border-ink hover:bg-ink hover:text-ground`;

const crop = { top: "object-top", center: "", bottom: "object-bottom" };

export function Tags({ tags }: { tags: string[] }) {
  return <p class="font-mono text-sm text-soft">{tags.join(", ")}</p>;
}

export function Status({ children }: { children: string }) {
  return (
    <span class="px-2 py-0.5 border border-soft font-mono text-xs whitespace-nowrap">
      {children}
    </span>
  );
}

export function Stats({ project }: { project: Project }) {
  if (!project.stats) return null;
  return (
    <dl class="flex flex-wrap gap-x-8 gap-y-3">
      {project.stats.map((stat) => (
        <div key={stat.label} class="flex flex-col-reverse">
          <dt class="text-sm text-soft">{stat.label}</dt>
          <dd class="font-mono text-xl font-semibold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Stands in for a picture that doesn't exist yet. */
export function NameTile({ name }: { name: string }) {
  return (
    <div class="w-full h-full flex items-center justify-center bg-black">
      <span class="px-4 text-center font-mono text-2xl font-semibold text-cream">{name}</span>
    </div>
  );
}

/** The project's picture, cropped to fill whatever holds it. */
export function Cover({ project, eager }: { project: Project; eager?: boolean }) {
  if (!project.image) return <NameTile name={project.name} />;
  return (
    <img
      src={asset(project.cover ?? project.image.src)}
      alt=""
      loading={eager ? "eager" : "lazy"}
      class={`w-full h-full ${
        project.fit === "contain" ? "object-contain p-3" : `object-cover ${crop[project.show ?? "center"]}`
      }`}
    />
  );
}

export function Heading({ id, children }: { id?: string; children: ComponentChildren }) {
  return <h2 id={id} class="font-mono text-2xl md:text-3xl font-semibold">{children}</h2>;
}
