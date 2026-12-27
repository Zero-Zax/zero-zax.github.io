import { useEffect, useState } from "preact/hooks";

export default function ThemeSwitch() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // index.html has already picked the theme by now.
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const change = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Private windows may not allow it. The switch still works on this page.
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light" : "Switch to dark"}
      onClick={change}
      class="relative shrink-0 flex items-center justify-between w-16 h-8 px-2 rounded-full border border-line bg-chip text-soft"
    >
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" fill="currentColor" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </svg>
      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
      </svg>
      {/* The knob covers the icon of the theme you're in. */}
      <span
        aria-hidden="true"
        class={`absolute top-[3px] left-[3px] w-6 h-6 rounded-full bg-accent transition-transform duration-200 ${
          dark ? "translate-x-8" : ""
        }`}
      />
    </button>
  );
}
