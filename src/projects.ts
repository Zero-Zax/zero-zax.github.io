// Every project on the site lives in this file. To add one, copy a block and
// change it. To hide one, delete its block.

export type Project = {
  name: string;
  /** One line, shown on the card. */
  summary: string;
  /** Paragraphs, shown when the card is opened. */
  details: string[];
  /** Languages and tools. */
  tags: string[];
  /** A picture in public/projects. Without one, the card shows the name. */
  image?: string;
  /** "contain" shows the whole picture, "cover" fills the card with it. */
  fit?: "contain" | "cover";
  /** With "cover", which part to keep when the picture is cropped. */
  show?: "center" | "bottom";
  /** A short label such as "In progress" or "Team project". */
  status?: string;
  stats?: { value: string; label: string }[];
  links?: { label: string; href: string }[];
};

export type ProjectGroup = { title: string; projects: Project[] };

export const featured: Project = {
  name: "SEIZE",
  summary: "A Roblox co-op horror game with more than 90 million visits.",
  details: [
    "Players collect scrap to meet a quota while monsters hunt them. I built SEIZE as part of a team.",
  ],
  tags: ["Roblox Studio", "Luau"],
  status: "Team project",
  stats: [
    { value: "90M+", label: "visits" },
    { value: "93%", label: "positive ratings" },
    { value: "4,000", label: "players at peak" },
  ],
  links: [
    {
      label: "Play on Roblox",
      href: "https://www.roblox.com/games/80399355300227/SEIZE",
    },
  ],
};

export const groups: ProjectGroup[] = [
  {
    title: "Games",
    projects: [
      {
        name: "Heaven or Hell",
        summary: "A Roblox horror game about judging souls on the night shift.",
        details: [
          "You're the night clerk at the Department of Final Dispositions. Souls arrive by tube, a terminal types out each life, and you decide between Heaven and Hell.",
          "After each verdict, the game is designed to show how other players judged the same soul.",
        ],
        tags: ["Roblox Studio", "Luau", "React-Lua", "Rojo"],
        image: "projects/heaven-or-hell.webp",
        fit: "cover",
        status: "In progress",
      },
      {
        name: "Reign",
        summary: "A Roblox fighting system with parries, combos and four styles.",
        details: [
          "The server decides every hit, and the player's own screen predicts the result so attacks feel instant.",
          "Lag compensation rewinds both position and defense, so a parry that looked right on your screen counts as a parry.",
        ],
        tags: ["Roblox Studio", "Luau", "Rojo", "Lune tests"],
        status: "In progress",
      },
      {
        name: "partystealer",
        summary: "A Roblox game about wrecking a party before you leave it.",
        details: [
          "Players slip into a party and try to mess it up with pranks before they head out.",
        ],
        tags: ["Roblox Studio", "Luau"],
        status: "In progress",
      },
      {
        name: "Hand Controlled Rocket League",
        summary: "Play Rocket League with your hands and a webcam.",
        details: [
          "Tracks both hands through a webcam and turns them into Xbox controller input. Hand position steers, and gestures throttle, brake, jump and boost.",
        ],
        tags: ["Python", "MediaPipe", "OpenCV"],
        image: "projects/hand-controlled.webp",
        fit: "cover",
        show: "bottom",
        links: [
          {
            label: "GitHub repository",
            href: "https://github.com/Zero-Zax/HandControlled-RocketLeague",
          },
        ],
      },
    ],
  },
  {
    title: "Apps and tools",
    projects: [
      {
        name: "ZDesk",
        summary: "Use your PC's apps from your phone, laid out for the phone.",
        details: [
          "Each PC window moves to a hidden, phone-shaped screen and streams to the phone, so it fits instead of being a shrunken desktop.",
          "It handles video, sound, touch, keyboard and clipboard, with an app switcher and split screen.",
        ],
        tags: ["Go", "Flutter", "Kotlin", "Linux"],
        status: "In progress",
      },
      {
        name: "VOD Analyzer",
        summary: "Measures how THE FINALS pros aim, straight from their videos.",
        details: [
          "A computer vision pipeline that finds each spray in a match video, measures recoil control and flicks, and builds a report with clips.",
        ],
        tags: ["Python", "OpenCV", "YOLO", "FFmpeg"],
        status: "In progress",
      },
      {
        name: "SnazZy",
        summary: "An offline e-reader for your own books.",
        details: [
          "Reads EPUB and TXT files with bookmarks, highlights, themes and an optional page curl. There's no account, and everything stays on the device.",
        ],
        tags: ["Flutter", "Dart", "SQLite"],
        image: "projects/snazzy.webp",
      },
      {
        name: "Linux Desktop",
        summary: "A 70s-terminal desktop across three monitors.",
        details: [
          "Custom panels for Hyprland: a block clock over a drawn sunset, live system stats, and a music player with a spectrum and mixer.",
        ],
        tags: ["Python", "GTK", "Hyprland", "Arch Linux"],
        image: "projects/desktop.webp",
        fit: "cover",
      },
      {
        name: "Botathan",
        summary: "An advanced bot for automating tasks.",
        details: [
          "Botathan is a comprehensive automation bot designed for streamlining product selection across multiple platforms. It features advanced AI integration and a Discord bot as an interface.",
          "Closed source.",
        ],
        tags: ["Discord"],
        image: "projects/botathan.webp",
      },
      {
        name: "This Website",
        summary: "The portfolio site you are currently viewing.",
        details: [
          "Built with Preact and Tailwind, with a live triangle-mesh background, responsive layout and dark mode.",
        ],
        tags: ["TypeScript", "Preact", "Tailwind"],
        image: "projects/website.webp",
        fit: "cover",
      },
    ],
  },
  {
    title: "Class projects",
    projects: [
      {
        name: "GitHub Project Crawler",
        summary: "A command-line tool that collects and ranks GitHub projects.",
        details: [
          "Searches GitHub for repositories and saves their stars, forks, language and size. An offline mode filters, sorts and ranks them, then exports to JSON or CSV.",
        ],
        tags: ["C++20", "CMake", "GoogleTest"],
      },
      {
        name: "SideQuest",
        summary: "An app for finding small adventures and people to join you.",
        details: [
          "A user experience project. My team designed the prototype, ran study sessions with it and redesigned it from what we learned.",
        ],
        tags: ["Figma", "User research"],
        image: "projects/sidequest.webp",
        status: "Team project",
      },
      {
        name: "CodePop",
        summary: "Order a custom soda ahead and pick it up from a locked box.",
        details: [
          "A phone app where you build a drink, pay, and get a box number and code for pickup. My team extended an earlier class project.",
        ],
        tags: ["React Native", "Expo", "Stripe"],
        status: "Team project",
      },
    ],
  },
];
