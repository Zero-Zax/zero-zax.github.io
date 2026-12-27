// Small pieces shared by the cards, the pop-ups and the project pages.

import type { ComponentChildren } from "preact";
import { asset } from "./paths";
import type { Project } from "./projects";

export const panel = "rounded-2xl border border-line bg-panel/90 backdrop-blur-md";

export const primaryButton =
  "inline-flex items-center px-5 py-2.5 rounded-lg font-semibold bg-[#7a12c0] hover:bg-[#8f1ddb] text-white transition-colors";
export const plainButton =
  "inline-flex items-center px-5 py-2.5 rounded-lg font-semibold border border-line bg-panel hover:border-accent text-ink transition-colors";

const crop = { top: "object-top", center: "", bottom: "object-bottom" };

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul class="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} class="px-2 py-0.5 rounded font-mono text-xs bg-chip text-soft">{tag}</li>
      ))}
    </ul>
  );
}

export function Status({ children }: { children: string }) {
  return (
    <span class="px-2 py-0.5 rounded font-mono text-xs font-semibold whitespace-nowrap border border-accent text-accent">
      {children}
    </span>
  );
}

export function Stats({ project }: { project: Project }) {
  if (!project.stats) return null;
  return (
    <dl class="flex flex-wrap gap-x-10 gap-y-4">
      {project.stats.map((stat) => (
        <div key={stat.label} class="flex flex-col-reverse">
          <dt class="text-sm text-soft">{stat.label}</dt>
          <dd class="font-mono text-3xl font-bold">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Stands in for a picture: the project's name over a piece of the mesh. */
export function NameTile({ name }: { name: string }) {
  const faces: [string, string][] = [
    ["0,40 90,0 150,70", "#2a2040"],
    ["0,40 150,70 60,110", "#1c1529"],
    ["90,0 230,20 150,70", "#382a57"],
    ["150,70 230,20 290,90", "#241b37"],
    ["150,70 290,90 200,130", "#30244a"],
    ["230,20 360,30 290,90", "#1a1426"],
    ["290,90 360,30 400,100", "#3f2f62"],
    ["290,90 400,100 340,150", "#281e3d"],
    ["60,110 150,70 200,130", "#352851"],
    ["60,110 200,130 130,160", "#211933"],
    ["0,40 60,110 0,180", "#30244a"],
    ["0,180 60,110 130,160", "#281e3d"],
    ["0,180 130,160 100,220", "#1a1426"],
    ["130,160 200,130 270,180", "#3f2f62"],
    ["130,160 270,180 210,220", "#2a2040"],
    ["200,130 290,90 340,150", "#1c1529"],
    ["200,130 340,150 270,180", "#302449"],
    ["270,180 340,150 330,220", "#241b37"],
    ["340,150 400,100 400,190", "#1a1426"],
  ];
  return (
    <div class="relative w-full h-full flex items-center justify-center bg-[#15101f] overflow-hidden">
      <svg class="absolute inset-0 w-full h-full" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {faces.map(([points, fill]) => <polygon key={points} points={points} fill={fill} stroke={fill} />)}
        <path d="M340 150 400 190 330 220Z" fill="none" stroke="#a020f0" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
      <span class="relative px-4 text-center font-mono text-3xl font-bold text-white">{name}</span>
    </div>
  );
}

/** The project's picture, cropped to fill whatever holds it. */
export function Cover({ project, eager }: { project: Project; eager?: boolean }) {
  if (!project.image) return <NameTile name={project.name} />;
  return (
    <img
      src={asset(project.image.src)}
      alt=""
      loading={eager ? "eager" : "lazy"}
      class={`w-full h-full ${
        project.fit === "contain" ? "object-contain p-3" : `object-cover ${crop[project.show ?? "center"]}`
      }`}
    />
  );
}

export function Heading({ id, children }: { id?: string; children: ComponentChildren }) {
  return <h2 id={id} class="font-mono text-3xl md:text-4xl font-bold">{children}</h2>;
}
