// The Technologies section. Items with an icon use a picture from public/icons,
// the others show a short mark.

export type Technology = { name: string; icon?: string; mark?: string };

export const technologies: { title: string; items: Technology[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Python", icon: "icons/python.png" },
      { name: "C/C++", icon: "icons/ccpp.png" },
      { name: "TypeScript", mark: "TS" },
      { name: "JavaScript", mark: "JS" },
      { name: "Go", mark: "Go" },
      { name: "Luau", mark: "Lu" },
      { name: "Kotlin", mark: "Kt" },
      { name: "Dart", mark: "Da" },
      { name: "Java", mark: "Ja" },
      { name: "Basic", icon: "icons/basic.png" },
    ],
  },
  {
    title: "Apps and web",
    items: [
      { name: "Flutter", mark: "Fl" },
      { name: "React Native", mark: "RN" },
      { name: "React", mark: "Re" },
      { name: "Preact", mark: "Pr" },
      { name: "Tailwind", mark: "Tw" },
      { name: "Node.js", mark: "No" },
      { name: "Django", mark: "Dj" },
      { name: "Stripe", mark: "St" },
      { name: "Discord", icon: "icons/discord.png" },
    ],
  },
  {
    title: "Vision and AI",
    items: [
      { name: "OpenCV", mark: "CV" },
      { name: "MediaPipe", mark: "MP" },
      { name: "NumPy", mark: "Np" },
      { name: "SciPy", mark: "Sp" },
      { name: "FFmpeg", mark: "FF" },
      { name: "Cuda", icon: "icons/cuda.png" },
      { name: "ChatGPT", icon: "icons/chatgpt.png" },
      { name: "Gemini", icon: "icons/gemini.png" },
      { name: "Llama", icon: "icons/llama.png" },
      { name: "Stability", icon: "icons/stablediffion.png" },
    ],
  },
  {
    title: "Data and systems",
    items: [
      { name: "Linux", mark: "Lx" },
      { name: "PostgreSQL", mark: "Pg" },
      { name: "SQLite", mark: "SQ" },
      { name: "Docker", mark: "Do" },
      { name: "Git", mark: "Gi" },
      { name: "GitHub Actions", mark: "GA" },
      { name: "CMake", mark: "CM" },
      { name: "GoogleTest", mark: "GT" },
      { name: "GTK", mark: "Gt" },
      { name: "Tailscale", mark: "Ts" },
      { name: "PowerShell", mark: "PS" },
    ],
  },
  {
    title: "Games and design",
    items: [
      { name: "Roblox Studio", mark: "Rb" },
      { name: "Figma", mark: "Fg" },
      { name: "Photoshop", mark: "Ph" },
      { name: "Fusion 360", mark: "F3" },
    ],
  },
];
