import type { ComponentChildren } from "preact";
import { homeHref, sectionHref } from "./paths";
import ThemeSwitch from "./ThemeSwitch";

const contact = [
  { label: "GitHub", href: "https://github.com/Zero-Zax" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zack-kingston-63208a231/" },
  { label: "zackrkingston3@gmail.com", href: "mailto:zackrkingston3@gmail.com" },
];

function TopBar() {
  const link = "py-2 hover:text-cream-bright hover:underline underline-offset-4";
  return (
    <header class="sticky top-0 z-40 bg-black text-cream dark:border-b border-line">
      <div class="flex items-center gap-4 sm:gap-7 max-w-[1040px] mx-auto px-4 h-14 font-mono text-sm">
        <a href={homeHref} class="mr-auto py-2 font-semibold whitespace-nowrap text-cream-bright">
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
    <footer id="contact" class="bg-black text-cream dark:border-t border-line">
      <div class="flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-3 max-w-[1040px] mx-auto px-4 py-9">
        <p class="mr-auto font-mono font-semibold text-cream-bright">Get in touch</p>
        {contact.map((item) => (
          <a
            key={item.href}
            href={item.href}
            class="underline underline-offset-4 decoration-cream-dim hover:decoration-cream"
          >
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

/** The top bar and footer that every page shares. */
export default function Layout({ children }: { children: ComponentChildren }) {
  return (
    <div class="flex flex-col min-h-screen font-sans">
      <TopBar />
      <main class="flex-grow w-full max-w-[1040px] mx-auto px-4">{children}</main>
      <Footer />
    </div>
  );
}
