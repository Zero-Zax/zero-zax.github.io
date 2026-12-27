import RandomShapesBackground from "./RandomShapesBackground";
import DarkModeToggle from "./DarkModeToggle";
import ProjectsSection from "./ProjectsSection";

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
              src="icons/headshot.webp"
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
                  src="icons/linkedin-favicon.png"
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
                  src="icons/github-favicon.png"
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
                  src="icons/email-favicon.png"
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
          <div class="flex flex-wrap gap-4 justify-center p-4 bg-white/70 backdrop-blur-md rounded-2xl shadow-md w-full dark:bg-gray-800/70">
            {/* Technology Items */}
            {([
              { name: "Luau", mark: "Lu" },
              { name: "TypeScript", mark: "TS" },
              { name: "Go", mark: "Go" },
              { name: "Flutter", mark: "Fl" },
              { name: "ChatGPT", icon: "icons/chatgpt.png" },
              { name: "Gemini", icon: "icons/gemini.png" },
              { name: "Llama", icon: "icons/llama.png" },
              { name: "Stability", icon: "icons/stablediffion.png" },
              { name: "Discord", icon: "icons/discord.png" },
              { name: "Python", icon: "icons/python.png" },
              { name: "C/C++", icon: "icons/ccpp.png" },
              { name: "Cuda", icon: "icons/cuda.png" },
              { name: "Basic", icon: "icons/basic.png" },
            ] as { name: string; icon?: string; mark?: string }[]).map((tech) => (
              <div
                key={tech.name}
                class="flex flex-col items-center justify-center w-[120px] h-[120px] p-4 bg-white/70 backdrop-blur-md rounded-lg shadow-md dark:bg-gray-800/70 transition hover:shadow-lg"
              >
                {tech.icon
                  ? (
                    <img
                      src={tech.icon}
                      alt=""
                      class="w-[50px] h-[50px] object-contain invert-0 dark:invert transition"
                    />
                  )
                  : (
                    <span
                      aria-hidden="true"
                      class="w-[50px] h-[50px] flex items-center justify-center rounded-lg text-xl font-bold bg-black text-white dark:bg-white dark:text-black transition"
                    >
                      {tech.mark}
                    </span>
                  )}
                <span class="text-center text-sm font-medium text-gray-700 dark:text-gray-300 mt-2">
                  {tech.name}
                </span>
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
