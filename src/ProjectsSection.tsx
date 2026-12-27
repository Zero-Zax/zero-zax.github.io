import { NameTile, panel, Status, Tags } from "./parts";
import { asset, projectHref } from "./paths";
import { featured, groups, type Project } from "./projects";

const heading = "text-3xl font-bold text-center mb-2 text-gray-800 dark:text-gray-200";
const crop = { top: "object-top", center: "", bottom: "object-bottom" };

function Card({ project }: { project: Project }) {
  return (
    <article class="group relative flex flex-col bg-white/70 backdrop-blur-md rounded-lg shadow-md dark:bg-gray-800/70 transition hover:shadow-lg hover:-translate-y-0.5 focus-within:outline focus-within:outline-2 focus-within:outline-[#a020f0] overflow-hidden">
      <div class="w-full h-48 md:h-60 bg-gray-100 dark:bg-gray-900/60">
        {project.image
          ? (
            <img
              src={asset(project.image.src)}
              alt=""
              loading="lazy"
              class={`w-full h-full ${
                project.fit === "cover"
                  ? `object-cover ${crop[project.show ?? "center"]}`
                  : "object-contain p-2"
              }`}
            />
          )
          : <NameTile name={project.name} />}
      </div>
      <div class="flex flex-col flex-grow gap-2 p-4 w-full">
        <div class="flex items-start justify-between gap-2">
          <h4 class="text-lg font-bold leading-tight text-black dark:text-white">
            {/* The link covers the whole card, so a click anywhere opens the page. */}
            <a
              href={projectHref(project)}
              class="focus:outline-none after:absolute after:inset-0 after:content-['']"
            >
              {project.name}
            </a>
          </h4>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="font-medium text-gray-800 dark:text-gray-200">
          {project.summary}
        </p>
        <p class="text-sm text-gray-700 dark:text-gray-300">
          {project.intro}
        </p>
        <div class="flex flex-col gap-3 mt-auto pt-1">
          <Tags tags={project.tags} />
          <span
            aria-hidden="true"
            class="text-sm font-semibold underline-offset-4 group-hover:underline text-[#7a12c0] dark:text-[#d29bff]"
          >
            See the project
          </span>
        </div>
      </div>
    </article>
  );
}

function Featured({ project }: { project: Project }) {
  return (
    <article class="overflow-hidden rounded-lg shadow-md bg-[#171a24] text-white">
      {project.image && (
        <a href={projectHref(project)} tabIndex={-1} aria-hidden="true">
          <img
            src={asset(project.image.src)}
            alt=""
            class="w-full h-52 sm:h-72 md:h-80 object-cover object-[50%_20%]"
          />
        </a>
      )}
      <div class="flex flex-col gap-4 p-5 md:p-7">
        <div class="flex items-center gap-3">
          <h4 class="text-4xl font-bold">{project.name}</h4>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="text-lg">{project.summary}</p>
        <p class="text-gray-300">{project.intro}</p>
        <dl class="flex flex-wrap gap-x-8 gap-y-3">
          {project.stats?.map((stat) => (
            <div key={stat.label} class="flex flex-col-reverse">
              <dt class="text-sm text-gray-300">{stat.label}</dt>
              <dd class="text-3xl font-bold">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div class="flex flex-wrap items-center gap-3">
          <a
            href={projectHref(project)}
            class="px-4 py-2 rounded-lg font-medium bg-[#7a12c0] hover:bg-[#8f1ddb] text-white transition"
          >
            See the project
          </a>
          {project.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              class="px-4 py-2 rounded-lg font-medium border border-white/40 hover:bg-white/10 text-white transition"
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

export default function ProjectsSection() {
  return (
    <div
      id="projects"
      class="flex flex-col items-center gap-8 max-w-[900px] w-[95%] animate-slide-in-left py-8"
    >
      <section class="w-full">
        <h3 class={heading}>Projects</h3>
        <div class={panel}>
          <Featured project={featured} />
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.title} class="w-full">
          <h3 class={heading}>{group.title}</h3>
          {/* An odd card out sits in the middle of its row. */}
          <div class={`flex flex-wrap justify-center gap-3 ${panel}`}>
            {group.projects.map((project) => (
              <div key={project.slug} class="flex w-full sm:w-[calc(50%-0.375rem)] [&>*]:w-full">
                <Card project={project} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
