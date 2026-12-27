import Layout from "./Layout";
import { NameTile, panel, primaryButton, Stats, Status, Tags } from "./parts";
import { asset, projectHref, sectionHref } from "./paths";
import { allProjects, type Picture, type Project, type Section } from "./projects";

function Figure({ picture, first }: { picture: Picture; first?: boolean }) {
  return (
    <figure class="flex flex-col gap-2">
      <img
        src={asset(picture.src)}
        alt={picture.alt}
        loading={first ? "eager" : "lazy"}
        class="w-full h-auto max-h-[680px] object-contain rounded-xl bg-[#15101f]"
      />
      {picture.caption && <figcaption class="text-sm text-soft">{picture.caption}</figcaption>}
    </figure>
  );
}

/** Shows the part before the colon in bold. */
function Point({ children }: { children: string }) {
  const colon = children.indexOf(": ");
  if (colon < 0) return <li>{children}</li>;
  return (
    <li>
      <strong class="font-semibold text-ink">{children.slice(0, colon + 1)}</strong>
      {children.slice(colon + 1)}
    </li>
  );
}

function Block({ section }: { section: Section }) {
  return (
    <section class="flex flex-col gap-3">
      <h2 class="font-mono text-xl font-bold">{section.title}</h2>
      {section.text?.map((paragraph) => (
        <p key={paragraph} class="text-soft leading-relaxed">{paragraph}</p>
      ))}
      {section.list && (
        <ul class="list-disc pl-5 flex flex-col gap-2 text-soft leading-relaxed marker:text-accent">
          {section.list.map((item) => <Point key={item}>{item}</Point>)}
        </ul>
      )}
      {section.output && (
        <pre
          tabIndex={0}
          class="overflow-x-auto rounded-xl p-4 font-mono text-[13px] leading-relaxed bg-[#15101f] text-[#f4f0f9]"
        >
          {section.output}
        </pre>
      )}
    </section>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const at = allProjects.indexOf(project);
  const next = allProjects[(at + 1) % allProjects.length];
  const previous = allProjects[(at + allProjects.length - 1) % allProjects.length];
  const icon = project.fit === "contain" ? project.image : undefined;

  return (
    <Layout>
      <div class="flex flex-col gap-5 pt-6 pb-20 animate-rise">
        <a
          href={sectionHref("projects")}
          class="self-start py-2 font-mono text-sm font-bold underline-offset-4 hover:underline"
        >
          ← All projects
        </a>

        <article class={`flex flex-col gap-9 p-5 md:p-10 ${panel}`}>
          <header class="flex flex-col sm:flex-row sm:items-center gap-6">
            {icon && (
              <img
                src={asset(icon.src)}
                alt={icon.alt}
                class="w-32 h-32 object-contain rounded-xl"
              />
            )}
            <div class="flex flex-col gap-4">
              <div class="flex flex-wrap items-center gap-3">
                <h1 class="font-mono text-3xl md:text-5xl font-bold leading-tight">{project.name}</h1>
                {project.status && <Status>{project.status}</Status>}
              </div>
              <p class="text-lg md:text-xl">{project.summary}</p>
              {project.links && (
                <div class="flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} class={primaryButton}>{link.label}</a>
                  ))}
                </div>
              )}
            </div>
          </header>

          {!project.image && (
            <div class="h-56 md:h-80 rounded-xl overflow-hidden" aria-hidden="true">
              <NameTile name={project.name} />
            </div>
          )}
          {project.image && !icon && <Figure picture={project.image} first />}

          <Stats project={project} />

          <div class="grid gap-9 md:grid-cols-[minmax(0,1fr)_240px]">
            <div class="flex flex-col gap-9 min-w-0 max-w-[42rem]">
              {project.sections.map((section) => <Block key={section.title} section={section} />)}
            </div>
            <aside class="order-first md:order-none flex flex-col gap-5 md:border-l md:pl-7 border-line">
              <dl class="grid grid-cols-2 md:grid-cols-1 gap-4">
                {project.facts?.map((fact) => (
                  <div key={fact.label}>
                    <dt class="text-sm text-soft">{fact.label}</dt>
                    <dd class="font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div class="flex flex-col gap-2">
                <p class="text-sm text-soft">Built with</p>
                <Tags tags={project.builtWith ?? project.tags} />
              </div>
            </aside>
          </div>

          {project.gallery && (
            <section class="flex flex-col gap-4">
              <h2 class="font-mono text-xl font-bold">More pictures</h2>
              <div class={`grid gap-6 ${project.gallery.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {project.gallery.map((picture) => <Figure key={picture.src} picture={picture} />)}
              </div>
            </section>
          )}
        </article>

        <nav aria-label="Other projects" class="grid sm:grid-cols-2 gap-5">
          {[previous, next].map((other, index) => (
            <a
              key={other.slug}
              href={projectHref(other)}
              class={`flex flex-col gap-1 p-5 hover:border-accent transition-colors ${panel} ${
                index ? "sm:text-right" : ""
              }`}
            >
              <span class="text-sm text-soft">{index ? "Next" : "Previous"}</span>
              <span class="font-mono font-bold">{other.name}</span>
            </a>
          ))}
        </nav>
      </div>
    </Layout>
  );
}
