import { useEffect, useRef } from "preact/hooks";
import { Cover, plainButton, primaryButton, Stats, Status, Tags } from "./parts";
import { projectHref } from "./paths";
import type { Project } from "./projects";

/** A short look at a project, with a button that leads to its page. */
export default function ProjectPopup({ project, onClose }: { project: Project; onClose: () => void }) {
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
      class="p-0 w-[92vw] max-w-[620px] max-h-[88vh] overflow-y-auto border border-soft bg-ground text-ink backdrop:bg-black/70"
    >
      <div class="relative h-52 sm:h-72 bg-raised border-b border-line">
        <Cover project={project} eager />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          class="absolute top-0 right-0 border-t-0 border-r-0 w-11 h-11 flex items-center justify-center border border-cream-dim bg-black text-cream hover:bg-cream hover:text-black"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div class="flex flex-col gap-4 p-5 sm:p-7">
        <div class="flex flex-wrap items-center gap-3">
          <h2 class="font-mono text-xl font-semibold">{project.name}</h2>
          {project.status && <Status>{project.status}</Status>}
        </div>
        <p class="font-semibold">{project.summary}</p>
        <p class="leading-relaxed">{project.intro}</p>
        <Stats project={project} />
        <Tags tags={project.tags} />
        <div class="flex flex-wrap gap-3 pt-2">
          <a href={projectHref(project)} class={primaryButton}>Open the full page</a>
          {project.links?.map((link) => (
            <a key={link.href} href={link.href} class={plainButton}>{link.label}</a>
          ))}
        </div>
      </div>
    </dialog>
  );
}
