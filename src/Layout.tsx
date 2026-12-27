import type { ComponentChildren } from "preact";
import Background from "./Background";
import { homeHref, sectionHref } from "./paths";
import ThemeSwitch from "./ThemeSwitch";

const contact = [
  { label: "GitHub", href: "https://github.com/Zero-Zax" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zack-kingston-63208a231/" },
  { label: "zackrkingston3@gmail.com", href: "mailto:zackrkingston3@gmail.com" },
];

function TopBar() {
  const link = "py-2 text-soft hover:text-ink transition-colors";
  return (
    <header class="sticky top-0 z-40 border-b border-line bg-panel/90 backdrop-blur-md">
      <div class="flex items-center gap-4 sm:gap-7 max-w-[1080px] mx-auto px-4 h-16 font-mono text-sm">
        <a href={homeHref} class="mr-auto py-2 text-base font-bold whitespace-nowrap">
          Zack<span class="hidden sm:inline"> Kingston</span>
        </a>
        <nav aria-label="Main" class="flex items-center gap-4 sm:gap-7">
          <a href={sectionHref("projects")} class={link}>Projects</a>
          <a href={sectionHref("technologies")} class={link}>Technologies</a>
          <a href={sectionHref("contact")} class={`${link} hidden sm:block`}>Contact</a>
        </nav>
        <ThemeSwitch />
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer id="contact" class="border-t border-line bg-panel/90">
      <div class="flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-3 max-w-[1080px] mx-auto px-4 py-8">
        <p class="mr-auto font-mono font-bold">Get in touch</p>
        {contact.map((item) => (
          <a key={item.href} href={item.href} class="text-soft hover:text-ink underline underline-offset-4 decoration-line">
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

/** The top bar, footer and background that every page shares. */
export default function Layout({ children }: { children: ComponentChildren }) {
  return (
    <div class="flex flex-col min-h-screen font-sans">
      <TopBar />
      <main class="flex-grow w-full max-w-[1080px] mx-auto px-4">{children}</main>
      <Footer />
      <Background />
    </div>
  );
}
