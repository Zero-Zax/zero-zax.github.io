import { useState } from "preact/hooks";
import { Cover, Heading, plainButton, primaryButton, Stats, Status, Tags } from "./parts";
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

function Row({ project, onOpen }: { project: Project; onOpen: Open }) {
  return (
    <article data-flash class="group relative grid sm:grid-cols-[240px_minmax(0,1fr)] md:grid-cols-[300px_minmax(0,1fr)] gap-x-7 gap-y-4 py-6 border-t border-line">
      <div class="h-48 sm:h-[150px] md:h-[180px] border border-line bg-raised">
        <Cover project={project} />
      </div>
      <div class="flex flex-col gap-2">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h4 class="font-mono text-lg font-semibold">
            {/* The link covers the whole row, so a click anywhere opens it. */}
            <OpenLink
              project={project}
              onOpen={onOpen}
              class="underline-offset-4 group-hover:underline after:absolute after:inset-0 after:content-['']"
            />
          </h4>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="font-semibold">{project.summary}</p>
        <p class="max-w-[40rem] leading-relaxed">{project.intro}</p>
        <Tags tags={project.tags} />
      </div>
    </article>
  );
}

function Featured({ project, onOpen }: { project: Project; onOpen: Open }) {
  return (
    <article class="grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-x-8 gap-y-5 items-center">
      <div class="aspect-[16/9] border border-line">
        <Cover project={project} eager />
      </div>
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-3">
          <h3 class="font-mono text-2xl font-semibold">
            <OpenLink project={project} onOpen={onOpen} class="underline-offset-4 hover:underline" />
          </h3>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="font-semibold">{project.summary}</p>
        <p class="leading-relaxed">{project.intro}</p>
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
    <section class="flex flex-col gap-7 py-14 border-t border-line">
      <Heading id="projects">Projects</Heading>
      <Featured project={featured} onOpen={setSelected} />

      {groups.map((group) => (
        <div key={group.title} class="flex flex-col gap-3 pt-7">
          <h3 class="font-mono text-lg font-semibold">{group.title}</h3>
          <div class="border-b border-line">
            {group.projects.map((project) => (
              <Row key={project.slug} project={project} onOpen={setSelected} />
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
