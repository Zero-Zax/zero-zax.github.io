import Layout from "./Layout";
import { Heading, panel, plainButton, primaryButton } from "./parts";
import { asset, sectionHref } from "./paths";
import ProjectsSection from "./ProjectsSection";
import { technologies } from "./technologies";

function Intro() {
  return (
    <section class="grid md:grid-cols-[1fr_320px] items-center gap-8 md:gap-14 pt-10 pb-14 md:py-24 animate-rise">
      <div class="flex flex-col gap-5 order-last md:order-none">
        <h1 class="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">Zack Kingston</h1>
        <p class="text-xl sm:text-2xl font-semibold">I build games, apps and tools.</p>
        <p class="max-w-[34rem] text-lg leading-relaxed">
          Computer Science student at Utah State University, graduating spring 2027.
        </p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href={sectionHref("projects")} class={primaryButton}>See my projects</a>
          <a href="https://github.com/Zero-Zax" class={plainButton}>GitHub</a>
          <a href="https://www.linkedin.com/in/zack-kingston-63208a231/" class={plainButton}>LinkedIn</a>
          {/* Resume: put the PDF in public/ and link it here. */}
        </div>
      </div>
      <img
        src={asset("icons/headshot.webp")}
        alt="Zack Kingston"
        class="w-44 h-52 md:w-full md:h-[380px] rounded-2xl object-cover object-[50%_20%] border border-line"
      />
    </section>
  );
}

function Technologies() {
  return (
    <section class="flex flex-col gap-6 py-20">
      <Heading id="technologies">Technologies</Heading>
      <div class={`flex flex-col ${panel}`}>
        {technologies.map((group) => (
          <div
            key={group.title}
            class="grid md:grid-cols-[180px_1fr] gap-3 md:gap-6 p-5 md:px-7 border-t border-line first:border-t-0"
          >
            <h3 class="font-mono font-bold md:pt-1.5">{group.title}</h3>
            <ul class="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <li key={tech.name} class="flex items-center gap-2 py-1 pl-1 pr-3 rounded-lg bg-chip">
                  {tech.icon
                    ? (
                      <img
                        src={asset(tech.icon)}
                        alt=""
                        class="w-7 h-7 p-0.5 object-contain dark:invert"
                      />
                    )
                    : (
                      <span
                        aria-hidden="true"
                        class="w-7 h-7 flex items-center justify-center rounded-md font-mono text-xs font-bold bg-ink text-ground"
                      >
                        {tech.mark}
                      </span>
                    )}
                  <span class="text-sm">{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout>
      <Intro />
      <ProjectsSection />
      <Technologies />
    </Layout>
  );
}
