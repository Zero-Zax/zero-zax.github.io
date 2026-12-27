// Small pieces shared by the cards and the project pages.

export const panel =
  "p-4 bg-white/70 backdrop-blur-md rounded-2xl shadow-md w-full dark:bg-gray-800/70";

export function Tags({ tags, onDark }: { tags: string[]; onDark?: boolean }) {
  return (
    <ul class="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          class={`px-2 py-0.5 text-xs font-medium rounded ${
            onDark
              ? "bg-white/15 text-white"
              : "bg-gray-200/80 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function Status({ children }: { children: string }) {
  return (
    <span class="px-2 py-0.5 text-xs font-semibold rounded bg-[#7a12c0] text-white whitespace-nowrap">
      {children}
    </span>
  );
}

/** Stands in for a picture: the project's name over a piece of the mesh. */
export function NameTile({ name }: { name: string }) {
  return (
    <div class="relative w-full h-full flex items-center justify-center bg-[#171a24] overflow-hidden">
      <svg
        class="absolute inset-0 w-full h-full"
        viewBox="0 0 400 220"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          stroke="#2b3044"
          stroke-width="1.5"
          d="M0 40 90 0 150 70 60 110ZM150 70 230 20 290 90 200 130ZM290 90 360 30 400 100 340 150ZM60 110 0 180 100 220 130 160ZM200 130 130 160 210 220 270 180ZM340 150 270 180 330 220 400 190ZM60 110 150 70 200 130 130 160ZM200 130 290 90 340 150 270 180ZM90 0 230 20M230 20 360 30M0 40V180M400 100V190"
        />
        <path
          stroke="#a020f0"
          stroke-width="2.5"
          stroke-linejoin="round"
          d="M340 150 400 190 330 220Z"
        />
      </svg>
      <span class="relative px-4 text-center text-2xl md:text-3xl font-bold text-white">
        {name}
      </span>
    </div>
  );
}
