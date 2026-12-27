import RandomShapesBackground from "./RandomShapesBackground";
import DarkModeToggle from "./DarkModeToggle";
import ProjectsSection from "./ProjectsSection";
import { panel } from "./parts";
import { asset } from "./paths";
import { technologies } from "./technologies";

export default function Home() {
  return (
    <main class="relative min-h-screen">
      {/* Toggle Header Button */}
      <div class="fixed bottom-4 right-4 p-2 rounded shadow-md z-50 bg-white/70 dark:bg-gray-800/70">
        <DarkModeToggle />
      </div>

      {/* Main Content */}
      <section id="about" class="relative z-10 flex flex-col items-center w-full bg-transparent">
        {/* About Me Section */}
        <div class="flex flex-col items-center gap-2 max-w-[900px] w-[95%] bg-transparent">
          {/* Headshot and Info */}
          <div class="flex flex-col md:flex-row items-center mt-[80px] justify-center p-2 bg-white/70 backdrop-blur-md rounded-2xl shadow-md w-full dark:bg-gray-800/70 animate-slide-in-left">
            {/* Image */}
            <img
              src={asset("icons/headshot.webp")}
              alt="Zack's Headshot"
              class="w-[265px] h-[200px] rounded-[10px] object-cover object-[50%_25%] border-2 border-gray-300"
            />
            {/* Text */}
            <div class="flex flex-col justify-center items-end w-full text-right">
              <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-200">
                Zack Kingston
              </h2>
              <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Computer Science student at Utah State University
              </p>
              <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                Utah, graduating spring 2027
              </p>
              <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                ‎
              </p>
              <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                I build games, apps and tools
              </p>
            </div>
          </div>

          {/* Social Links Section */}
          <div class="flex justify-between w-full">
            <div class="flex-grow"></div>
            <div class="flex gap-2 animate-slide-in-right">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/zack-kingston-63208a231/"
                class="w-[50px] h-[50px] flex items-center justify-center bg-white/70 backdrop-blur-md rounded-lg shadow-md hover:shadow-lg dark:bg-gray-800/70 transition"
              >
                <img
                  src={asset("icons/linkedin-favicon.png")}
                  alt="LinkedIn"
                  class="w-9 h-9 invert-0 dark:invert transition"
                />
              </a>
              {/* GitHub */}
              <a
                href="https://github.com/Zero-Zax"
                class="w-[50px] h-[50px] flex items-center justify-center bg-white/70 backdrop-blur-md rounded-lg shadow-md hover:shadow-lg dark:bg-gray-800/70 transition"
              >
                <img
                  src={asset("icons/github-favicon.png")}
                  alt="GitHub"
                  class="w-9 h-9 invert-0 dark:invert transition"
                />
              </a>
              {/* Email */}
              <a
                href="mailto:zackrkingston3@gmail.com"
                class="w-[50px] h-[50px] flex items-center justify-center bg-white/70 backdrop-blur-md rounded-lg shadow-md hover:shadow-lg dark:bg-gray-800/70 transition"
              >
                <img
                  src={asset("icons/email-favicon.png")}
                  alt="Email"
                  class="w-9 h-9 invert-0 dark:invert transition"
                />
              </a>
              {/* Resume: put the PDF in public/ and link it here. */}
            </div>
          </div>
        </div>

        {/* Technologies Section */}
        <div class="flex flex-col items-center gap-2 max-w-[900px] w-[95%] animate-slide-in-left">
          <h3 class="text-3xl font-bold text-center mb-2 text-gray-800 dark:text-gray-200">
            Technologies
          </h3>
          <div class={`flex flex-col gap-5 ${panel}`}>
            {technologies.map((group) => (
              <div key={group.title} class="flex flex-col gap-2">
                <h4 class="font-bold text-gray-800 dark:text-gray-200">{group.title}</h4>
                <ul class="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech.name}
                      class="flex items-center gap-2 py-1.5 pl-1.5 pr-3 bg-white/70 rounded-lg shadow-md dark:bg-gray-800/70"
                    >
                      {tech.icon
                        ? (
                          <img
                            src={asset(tech.icon)}
                            alt=""
                            class="w-8 h-8 p-0.5 object-contain invert-0 dark:invert transition"
                          />
                        )
                        : (
                          <span
                            aria-hidden="true"
                            class="w-8 h-8 flex items-center justify-center rounded-md text-sm font-bold bg-black text-white dark:bg-white dark:text-black transition"
                          >
                            {tech.mark}
                          </span>
                        )}
                      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {tech.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <ProjectsSection />
      </section>

      {/* Random Background */}
      <RandomShapesBackground />
    </main>
  );
}
