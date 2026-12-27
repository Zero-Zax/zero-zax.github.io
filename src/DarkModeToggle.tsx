import { asset } from "./paths";
import { useSignal } from "@preact/signals";
import { useEffect } from "preact/hooks";

export default function DarkModeToggle() {
  const isDarkMode = useSignal(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      isDarkMode.value = document.documentElement.classList.contains("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    if (typeof window !== "undefined") {
      isDarkMode.value = !isDarkMode.value;
      if (isDarkMode.value) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      try {
        localStorage.setItem("theme", isDarkMode.value ? "dark" : "light");
      } catch {
        // Private windows may not allow it. The switch still works on this page.
      }
    }
  };

  return (
    <div class="flex items-center">
      <label class="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          aria-label="Dark mode"
          class="sr-only"
          checked={isDarkMode.value}
          onChange={toggleDarkMode}
        />
        <div class="w-10 h-5 bg-gray-200 rounded-full peer dark:bg-gray-700 transition-colors duration-300">
          <div
            class={`absolute top-0.5 ${
              isDarkMode.value ? "left-5" : "left-0.5"
            } w-4 h-4 flex items-center justify-center bg-white rounded-full shadow-md transition-all duration-300`}
          >
            {isDarkMode.value ? (
              <img
                src={asset("icons/moon.png")}
                alt=""
                class="w-3.5 h-3.5 "
              />
            ) : (
              <img
                src={asset("icons/sun.png")}
                alt=""
                class="w-3.5 h-3.5"
              />
            )}
          </div>
        </div>
      </label>
    </div>
  );
}
