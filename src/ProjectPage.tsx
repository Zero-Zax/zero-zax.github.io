import DarkModeToggle from "./DarkModeToggle";
import RandomShapesBackground from "./RandomShapesBackground";
import { NameTile, panel, Status, Tags } from "./parts";
import { asset, homeHref, projectHref, projectsHref } from "./paths";
import { allProjects, type Picture, type Project, type Section } from "./projects";

const body = "text-gray-700 dark:text-gray-300 leading-relaxed";
const strong = "text-gray-900 dark:text-white";
const accent = "text-[#7a12c0] dark:text-[#d29bff]";

function Figure({ picture, first }: { picture: Picture; first?: boolean }) {
  return (
    <figure class="flex flex-col gap-2">
      <img
        src={asset(picture.src)}
        alt={picture.alt}
        loading={first ? "eager" : "lazy"}
        class="w-full h-auto max-h-[640px] object-contain rounded-lg bg-[#171a24]"
      />
      {picture.caption && (
        <figcaption class="text-sm text-gray-600 dark:text-gray-400">
          {picture.caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Shows the part before the colon in bold. */
function Point({ children }: { children: string }) {
  const colon = children.indexOf(": ");
  if (colon < 0) return <li>{children}</li>;
  return (
    <li>
      <strong class={strong}>{children.slice(0, colon + 1)}</strong>
      {children.slice(colon + 1)}
    </li>
  );
}

function Block({ section }: { section: Section }) {
  return (
    <section class="flex flex-col gap-3">
      <h2 class={`text-xl font-bold ${strong}`}>{section.title}</h2>
      {section.text?.map((paragraph) => <p key={paragraph} class={body}>{paragraph}</p>)}
      {section.list && (
        <ul class={`list-disc pl-5 flex flex-col gap-1.5 ${body}`}>
          {section.list.map((item) => <Point key={item}>{item}</Point>)}
        </ul>
      )}
      {section.output && (
        <pre
          tabIndex={0}
          class="overflow-x-auto rounded-lg p-4 text-sm leading-relaxed bg-[#171a24] text-gray-100"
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
  const icon = project.image && project.fit !== "cover" && project.slug !== "seize";

  return (
    <main class="relative min-h-screen">
      <div class="fixed bottom-4 right-4 p-2 rounded shadow-md z-50 bg-white/70 dark:bg-gray-800/70">
        <DarkModeToggle />
      </div>

      <div class="relative z-10 flex flex-col gap-4 max-w-[900px] w-[95%] mx-auto pt-4 pb-20 animate-fade-in">
        <nav class={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 !py-3 ${panel}`}>
          <a href={projectsHref} class={`font-semibold hover:underline ${accent}`}>
            ← All projects
          </a>
          <a href={homeHref} class={`font-bold hover:underline ${strong}`}>Zack Kingston</a>
        </nav>

        <article class={`flex flex-col gap-8 md:!p-8 ${panel}`}>
          <header class={`flex gap-5 ${icon ? "flex-col sm:flex-row sm:items-center" : "flex-col"}`}>
            {icon && (
              <img
                src={asset(project.image!.src)}
                alt={project.image!.alt}
                class="w-32 h-32 object-contain rounded-lg"
              />
            )}
            <div class="flex flex-col gap-3">
              <div class="flex flex-wrap items-center gap-3">
                <h1 class={`text-3xl md:text-4xl font-bold ${strong}`}>{project.name}</h1>
                {project.status && <Status>{project.status}</Status>}
              </div>
              <p class={`text-lg ${body}`}>{project.summary}</p>
              {project.links && (
                <div class="flex flex-wrap gap-3 pt-1">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      class="px-4 py-2 rounded-lg font-medium bg-[#7a12c0] hover:bg-[#8f1ddb] text-white transition"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>

          {!project.image && (
            <div class="h-56 md:h-80 rounded-lg overflow-hidden" aria-hidden="true">
              <NameTile name={project.name} />
            </div>
          )}
          {project.image && !icon && <Figure picture={project.image} first />}

          {project.stats && (
            <dl class="flex flex-wrap gap-x-10 gap-y-4">
              {project.stats.map((stat) => (
                <div key={stat.label} class="flex flex-col-reverse">
                  <dt class="text-sm text-gray-600 dark:text-gray-400">{stat.label}</dt>
                  <dd class={`text-3xl font-bold ${strong}`}>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div class="grid gap-8 md:grid-cols-[minmax(0,1fr)_230px]">
            <div class="flex flex-col gap-8 min-w-0">
              {project.sections.map((section) => <Block key={section.title} section={section} />)}
            </div>
            <aside class="order-first md:order-none flex flex-col gap-5 md:border-l md:pl-6 border-gray-300 dark:border-gray-600">
              <dl class="grid grid-cols-2 md:grid-cols-1 gap-4">
                {project.facts?.map((fact) => (
                  <div key={fact.label}>
                    <dt class="text-sm text-gray-600 dark:text-gray-400">{fact.label}</dt>
                    <dd class={`font-medium ${strong}`}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div class="flex flex-col gap-2">
                <p class="text-sm text-gray-600 dark:text-gray-400">Built with</p>
                <Tags tags={project.builtWith ?? project.tags} />
              </div>
            </aside>
          </div>

          {project.gallery && (
            <section class="flex flex-col gap-4">
              <h2 class={`text-xl font-bold ${strong}`}>More pictures</h2>
              <div class={`grid gap-5 ${project.gallery.length > 1 ? "sm:grid-cols-2" : ""}`}>
                {project.gallery.map((picture) => <Figure key={picture.src} picture={picture} />)}
              </div>
            </section>
          )}
        </article>

        <nav aria-label="Other projects" class={`grid grid-cols-2 gap-4 ${panel}`}>
          {[previous, next].map((other, index) => (
            <a
              key={other.slug}
              href={projectHref(other)}
              class={`group flex flex-col ${index ? "text-right items-end" : ""}`}
            >
              <span class="text-sm text-gray-600 dark:text-gray-400">
                {index ? "Next" : "Previous"}
              </span>
              <span class={`font-semibold group-hover:underline ${accent}`}>{other.name}</span>
            </a>
          ))}
        </nav>
      </div>

      <RandomShapesBackground />
    </main>
  );
}
