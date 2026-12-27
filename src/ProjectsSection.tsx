import { useEffect, useRef, useState } from "preact/hooks";
import { featured, groups, type Project } from "./projects";

const heading = "text-3xl font-bold text-center mb-2 text-gray-800 dark:text-gray-200";
const panel = "p-4 bg-white/70 backdrop-blur-md rounded-2xl shadow-md w-full dark:bg-gray-800/70";

function Tags({ tags, onDark }: { tags: string[]; onDark?: boolean }) {
  return (
    <ul class="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          class={`px-2 py-0.5 text-xs font-medium rounded ${
            onDark
              ? "bg-white/15 text-white"
              : "bg-gray-200/80 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Status({ children }: { children: string }) {
  return (
    <span class="px-2 py-0.5 text-xs font-semibold rounded bg-[#7a12c0] text-white whitespace-nowrap">
      {children}
    </span>
  );
}

/** Stands in for a picture: the project's name over a piece of the mesh. */
function NameTile({ name }: { name: string }) {
  return (
    <div class="relative w-full h-full flex items-center justify-center bg-[#171a24] overflow-hidden">
      <svg
        class="absolute inset-0 w-full h-full"
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          stroke="#2b3044"
          stroke-width="1.5"
          d="M0 40 90 0 150 70 60 110ZM150 70 230 20 290 90 200 130ZM290 90 360 30 400 100 340 150ZM60 110 0 180 100 220 130 160ZM200 130 130 160 210 220 270 180ZM340 150 270 180 330 220 400 190ZM60 110 150 70 200 130 130 160ZM200 130 290 90 340 150 270 180ZM90 0 230 20M230 20 360 30M0 40V180M400 100V190"
        />
        <path
          stroke="#a020f0"
          stroke-width="2.5"
          stroke-linejoin="round"
          d="M340 150 400 190 330 220Z"
        />
      </svg>
      <span class="relative px-4 text-center text-2xl md:text-3xl font-bold text-white">
        {name}
      </span>
    </div>
  );
}

function Card({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article class="relative flex flex-col bg-white/70 backdrop-blur-md rounded-lg shadow-md dark:bg-gray-800/70 transition hover:shadow-lg hover:-translate-y-0.5 focus-within:outline focus-within:outline-2 focus-within:outline-[#a020f0] overflow-hidden">
      <div class="w-full h-44 md:h-52 bg-gray-100 dark:bg-gray-900/60">
        {project.image
          ? (
            <img
              src={project.image}
              alt=""
              loading="lazy"
              class={`w-full h-full ${
                project.fit === "cover"
                  ? `object-cover ${project.show === "bottom" ? "object-bottom" : ""}`
                  : "object-contain p-2"
              }`}
            />
          )
          : <NameTile name={project.name} />}
      </div>
      <div class="flex flex-col gap-2 p-3 w-full">
        <div class="flex items-start justify-between gap-2">
          <h4 class="text-lg font-bold leading-tight text-black dark:text-white">
            {/* The button covers the whole card, so a click anywhere opens it. */}
            <button
              type="button"
              onClick={onOpen}
              class="text-left focus:outline-none after:absolute after:inset-0 after:content-['']"
            >
              {project.name}
            </button>
          </h4>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="text-sm font-medium text-gray-700 dark:text-gray-300">
          {project.summary}
        </p>
        <Tags tags={project.tags} />
      </div>
    </article>
  );
}

function Featured({ project }: { project: Project }) {
  return (
    <article class="relative overflow-hidden rounded-lg shadow-md bg-[#171a24] text-white p-5 md:p-7">
      <svg
        class="absolute inset-0 w-full h-full"
        viewBox="0 0 860 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          stroke="#2b3044"
          stroke-width="1.5"
          d="M0 60 120 0 200 90 80 150ZM200 90 330 20 400 120 270 180ZM400 120 520 40 610 130 480 200ZM610 130 720 20 800 110 690 210ZM80 150 0 260 140 300 190 220ZM270 180 190 220 290 300 380 240ZM480 200 380 240 500 300 590 250ZM690 210 590 250 700 300 810 260ZM80 150 200 90 270 180 190 220ZM270 180 400 120 480 200 380 240ZM480 200 610 130 690 210 590 250ZM800 110 860 60M810 260 860 200"
        />
        <path
          stroke="#a020f0"
          stroke-width="2.5"
          stroke-linejoin="round"
          d="M610 130 720 20 800 110ZM690 210 610 130 800 110Z"
        />
      </svg>
      <div class="relative flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <h4 class="text-4xl font-bold">{project.name}</h4>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="text-lg max-w-[34rem]">{project.summary}</p>
        <p class="text-gray-300 max-w-[34rem]">{project.details.join(" ")}</p>
        <dl class="flex flex-wrap gap-x-8 gap-y-3">
          {project.stats?.map((stat) => (
            <div key={stat.label} class="flex flex-col-reverse">
              <dt class="text-sm text-gray-300">{stat.label}</dt>
              <dd class="text-3xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div class="flex flex-wrap items-center gap-3">
          {project.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              class="px-4 py-2 rounded-lg font-medium bg-[#7a12c0] hover:bg-[#8f1ddb] text-white transition"
            >
              {link.label}
            </a>
          ))}
          <Tags tags={project.tags} onDark />
        </div>
      </div>
    </article>
  );
}

function Details({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // The browser's own dialog keeps focus inside and closes on Escape.
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      aria-label={project.name}
      class="p-0 rounded-lg shadow-md bg-white dark:bg-gray-800 max-w-[600px] w-[92%] backdrop:bg-black/70"
    >
      <div class="flex flex-col gap-4 p-6 md:p-8">
        <div class="flex items-start justify-between gap-4">
          <h3 class="text-2xl font-bold text-gray-800 dark:text-gray-200">
            {project.name}
          </h3>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            class="shrink-0 px-2 py-1 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          >
            Close
          </button>
        </div>
        {project.details.map((paragraph) => (
          <p key={paragraph} class="text-gray-700 dark:text-gray-300">
            {paragraph}
          </p>
        ))}
        <Tags tags={project.tags} />
        {project.links?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            class="font-medium underline text-[#7a12c0] dark:text-[#d29bff]"
          >
            {link.label}
          </a>
        ))}
      </div>
    </dialog>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <div class="flex flex-col items-center gap-8 max-w-[900px] w-[95%] animate-slide-in-left py-8">
      <section class="w-full">
        <h3 class={heading}>Projects</h3>
        <div class={panel}>
          <Featured project={featured} />
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.title} class="w-full">
          <h3 class={heading}>{group.title}</h3>
          {/* A card on its own sits in the middle of its panel. */}
          <div
            class={`grid grid-cols-1 gap-3 ${
              group.projects.length === 1 ? "sm:grid-cols-[50%] justify-center" : "sm:grid-cols-2"
            } ${panel}`}
          >
            {group.projects.map((project) => (
              <Card
                key={project.name}
                project={project}
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
        </section>
      ))}

      {selected && (
        <Details
          key={selected.name}
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
