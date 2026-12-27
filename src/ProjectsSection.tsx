import { useState } from "preact/hooks";
import { Cover, Heading, panel, plainButton, primaryButton, Stats, Status, Tags } from "./parts";
import { projectHref } from "./paths";
import ProjectPopup from "./ProjectPopup";
import { featured, groups, type Project } from "./projects";

type Open = (project: Project) => void;

/**
 * Opens the project's pop-up. It is a real link to the project's page, so
 * opening it in a new tab works, and so does the page without scripts.
 */
function OpenLink({ project, onOpen, class: classes }: { project: Project; onOpen: Open; class: string }) {
  return (
    <a
      href={projectHref(project)}
      aria-haspopup="dialog"
      class={classes}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        onOpen(project);
      }}
    >
      {project.name}
    </a>
  );
}

/** A wide card has its picture beside the text, for a group with one project. */
function Card({ project, wide, onOpen }: { project: Project; wide?: boolean; onOpen: Open }) {
  return (
    <article
      class={`relative flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent focus-within:border-accent ${
        wide ? "md:grid md:grid-cols-2" : ""
      } ${panel}`}
    >
      <div class={`w-full h-52 bg-chip ${wide ? "md:h-72" : ""}`}>
        <Cover project={project} />
      </div>
      <div class={`flex flex-col flex-grow gap-3 p-5 ${wide ? "md:p-8 md:justify-center" : ""}`}>
        <div class="flex items-start justify-between gap-3">
          <h4 class="font-mono text-lg font-bold leading-tight">
            {/* The link covers the whole card, so a click anywhere opens it. */}
            <OpenLink project={project} onOpen={onOpen} class="after:absolute after:inset-0 after:content-['']" />
          </h4>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="font-semibold">{project.summary}</p>
        <p class="text-sm text-soft leading-relaxed">{project.intro}</p>
        <div class={wide ? "pt-1" : "mt-auto pt-1"}>
          <Tags tags={project.tags} />
        </div>
      </div>
    </article>
  );
}

function Featured({ project, onOpen }: { project: Project; onOpen: Open }) {
  return (
    <article class={`grid md:grid-cols-[1.25fr_1fr] overflow-hidden ${panel}`}>
      <div class="relative h-60 sm:h-80 md:h-auto md:min-h-[400px] bg-[#15101f]">
        <div class="absolute inset-0">
          <Cover project={project} eager />
        </div>
      </div>
      <div class="flex flex-col justify-center gap-4 p-6 md:p-8">
        <div class="flex flex-wrap items-center gap-3">
          <h3 class="font-mono text-4xl font-bold">
            <OpenLink project={project} onOpen={onOpen} class="hover:text-accent transition-colors" />
          </h3>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="text-lg font-semibold">{project.summary}</p>
        <p class="text-soft leading-relaxed">{project.intro}</p>
        <Stats project={project} />
        <Tags tags={project.tags} />
        <div class="flex flex-wrap gap-3 pt-1">
          <a href={projectHref(project)} class={primaryButton}>Open the full page</a>
          {project.links?.map((link) => (
            <a key={link.href} href={link.href} class={plainButton}>{link.label}</a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section class="flex flex-col gap-6">
      <Heading id="projects">Projects</Heading>
      <Featured project={featured} onOpen={setSelected} />

      {groups.map((group) => (
        <div key={group.title} class="flex flex-col gap-4 pt-6">
          <h3 class="font-mono text-xl font-bold">{group.title}</h3>
          <div class={`grid gap-5 ${group.projects.length > 1 ? "sm:grid-cols-2 lg:grid-cols-3" : ""}`}>
            {group.projects.map((project) => (
              <Card
                key={project.slug}
                project={project}
                wide={group.projects.length === 1}
                onOpen={setSelected}
              />
            ))}
          </div>
        </div>
      ))}

      {selected && (
        <ProjectPopup key={selected.slug} project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
