import Layout from "./Layout";
import { Heading, plainButton, primaryButton } from "./parts";
import { asset, sectionHref } from "./paths";
import ProjectsSection from "./ProjectsSection";
import { technologies } from "./technologies";

function Intro() {
  return (
    <section class="grid md:grid-cols-[minmax(0,1fr)_260px] items-center gap-8 md:gap-14 py-10 md:py-16">
      <div class="flex flex-col gap-4 order-last md:order-none">
        <h1 class="font-mono text-4xl sm:text-5xl font-semibold leading-tight">Zack Kingston</h1>
        <p class="text-xl">I build games, apps and tools.</p>
        <p class="max-w-[34rem] text-lg leading-relaxed">
          Computer Science student at Utah State University, graduating spring 2027.
        </p>
        <div class="flex flex-wrap gap-3 pt-3">
          <a href={sectionHref("projects")} class={primaryButton}>See my projects</a>
          <a href="https://github.com/Zero-Zax" class={plainButton}>GitHub</a>
          <a href="https://www.linkedin.com/in/zack-kingston-63208a231/" class={plainButton}>LinkedIn</a>
          {/* Resume: put the PDF in public/ and link it here. */}
        </div>
      </div>
      <img
        src={asset("icons/headshot.webp")}
        alt="Zack Kingston"
        class="w-40 h-48 md:w-full md:h-[310px] object-cover object-[50%_20%] border border-line"
      />
    </section>
  );
}

function Technologies() {
  return (
    <section class="flex flex-col gap-7 pt-4 pb-20">
      <Heading id="technologies">Technologies</Heading>
      <dl class="border-b border-line">
        {technologies.map((group) => (
          <div
            key={group.title}
            class="grid md:grid-cols-[300px_minmax(0,1fr)] gap-x-7 gap-y-1 py-4 border-t border-line"
          >
            <dt class="font-mono font-semibold">{group.title}</dt>
            <dd class="leading-relaxed">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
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
