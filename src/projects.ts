// Every project on the site lives in this file, card and page both. To add one,
// copy a block and change it. To hide one, delete its block.

export type Picture = {
  /** A file in public/projects. */
  src: string;
  /** What the picture shows, for people who can't see it. */
  alt: string;
  caption?: string;
};

export type Section = {
  title: string;
  /** Paragraphs. */
  text?: string[];
  /** Bullet points. "Name: rest" shows the name in bold. */
  list?: string[];
  /** Plain program output, shown as it is. */
  output?: string;
};

export type Project = {
  /** The page's address: /projects/slug/ */
  slug: string;
  name: string;
  /** One line, shown on the card and at the top of the page. */
  summary: string;
  /** A short paragraph, shown on the card under the summary. */
  intro: string;
  /** Languages and tools, shown on the card. */
  tags: string[];
  /** The full list for the page. Without one, the page shows the tags. */
  builtWith?: string[];
  /** The main picture. Without one, the card and page show the name. */
  image?: Picture;
  /** "cover" (the default) fills the card. "contain" is for icons. */
  fit?: "contain" | "cover";
  /** Which part to keep when the picture is cropped. */
  show?: "top" | "center" | "bottom";
  /** A short label such as "In progress" or "Team project". */
  status?: string;
  stats?: { value: string; label: string }[];
  facts?: { label: string; value: string }[];
  sections: Section[];
  /** More pictures, shown on the page. */
  gallery?: Picture[];
  links?: { label: string; href: string }[];
};

export type ProjectGroup = { title: string; projects: Project[] };

export const featured: Project = {
  slug: "seize",
  name: "SEIZE",
  summary: "A Roblox co-op horror game with more than 90 million visits.",
  intro:
    "Players collect scrap to meet a quota while monsters hunt them. I co-developed SEIZE as part of a team.",
  tags: ["Roblox Studio", "Luau"],
  image: {
    src: "projects/seize.webp",
    alt: "SEIZE cover art: three wide-eyed blocky characters under the S.E.I.Z.E logo",
  },
  status: "Team project",
  stats: [
    { value: "90M+", label: "visits" },
    { value: "93%", label: "positive ratings" },
    { value: "4,000", label: "players at peak" },
  ],
  facts: [
    { label: "Type", value: "Team project" },
    { label: "Released", value: "2025, on Roblox" },
    { label: "Genre", value: "Co-op survival horror" },
  ],
  sections: [
    {
      title: "The game",
      text: [
        "You and your friends search for scrap and carry it out to meet a quota. The trouble is what else is in there with you: monsters hunt the players in the dark.",
        "You can run, crouch, shrink down to a tiny size, grab items and open doors. Up to 25 players share a server.",
      ],
    },
    {
      title: "How it's doing",
      list: [
        "Visits: more than 90 million since release.",
        "Favorites: more than 480,000.",
        "Ratings: 93% positive, from over 130,000 votes.",
        "Players: about 4,000 at once at its busiest.",
      ],
    },
    {
      title: "How it's built",
      text: [
        "SEIZE is made in Roblox Studio and scripted in Luau, Roblox's typed version of Lua. It's still being updated.",
      ],
    },
  ],
  gallery: [
    {
      src: "projects/seize-skull.webp",
      alt: "A green character in a wood-paneled room, with a huge skull-faced monster behind it",
      caption: "Something is always behind you.",
    },
    {
      src: "projects/seize-figure.webp",
      alt: "A tall cloaked figure with a pale smiling mask reaching for a blue character",
      caption: "One of the monsters.",
    },
    {
      src: "projects/seize-goose.webp",
      alt: "A calm goose, and the same goose with a giant beak full of teeth",
      caption: "Be careful around the goose.",
    },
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
        slug: "hand-controlled-rocket-league",
        name: "Hand Controlled Rocket League",
        summary: "Play Rocket League with your hands and a webcam.",
        intro:
          "A webcam tracks both hands and turns them into a virtual Xbox controller. One hand steers and drives, the other jumps and boosts.",
        tags: ["Python", "MediaPipe", "OpenCV"],
        builtWith: ["Python", "MediaPipe Hands", "OpenCV", "NumPy", "vgamepad", "Tkinter"],
        image: {
          src: "projects/hand-controlled.webp",
          alt: "Rocket League running next to webcam windows with both hands tracked",
        },
        show: "bottom",
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "Made in", value: "2025" },
          { label: "Runs on", value: "Windows, with any webcam" },
        ],
        sections: [
          {
            title: "What it does",
            text: [
              "Rocket League only knows about controllers and keyboards. This program sits in between: it watches your hands through a webcam and presses the buttons of an Xbox 360 controller that doesn't exist. The game can't tell the difference, so nothing in it has to be changed.",
            ],
          },
          {
            title: "The controls",
            list: [
              "Steer: point with your index finger and tilt it left or right.",
              "Throttle: point up.",
              "Brake and reverse: point down.",
              "Jump: pinch thumb and index finger on the other hand.",
              "Boost: pinch thumb and middle finger on the other hand.",
            ],
          },
          {
            title: "How it works",
            text: [
              "MediaPipe finds 21 points on each hand in every frame. The angle between the index finger's knuckle and tip becomes the left stick, and its direction decides the triggers. A pinch counts when two fingertips come close enough together.",
              "The webcam is read on its own thread, so a slow frame doesn't hold up the controls, and the controller gets one clean update per frame. When a hand leaves the picture its buttons are let go, so the car doesn't keep driving without you.",
              "A small window shows the plain video and the tracked video side by side, which makes it easy to see what the program thinks you're doing.",
            ],
          },
        ],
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
        slug: "zdesk",
        name: "ZDesk",
        summary: "Use your PC's apps from your phone, laid out for the phone.",
        intro:
          "Each PC window moves to a hidden, phone-shaped screen and streams to the phone, so it fits instead of being a shrunken desktop.",
        tags: ["Go", "Flutter", "Kotlin", "Linux"],
        builtWith: [
          "Go",
          "Flutter",
          "Kotlin",
          "C",
          "Wayland",
          "Hyprland",
          "NVENC H.264",
          "WebSocket",
          "Tailscale",
        ],
        image: {
          src: "projects/zdesk-app.webp",
          alt: "Three ZDesk screens: the list of windows and apps on the PC, a PC browser showing a Wikipedia page fitted to the phone, and the app switcher",
          caption:
            "The PC's windows and apps, a PC browser open on an emulated phone, and the switcher. The list and the switcher show a sample PC.",
        },
        status: "In progress",
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "Started", value: "2026" },
          { label: "Runs on", value: "Linux with Hyprland, and Android" },
          { label: "Size", value: "About 33,000 lines of Go, Dart and Kotlin" },
        ],
        sections: [
          {
            title: "The problem",
            text: [
              "Remote desktop apps show your whole monitor on a phone. Everything is tiny, and you spend your time zooming and dragging. ZDesk does the opposite: pick one window and it behaves like an app made for the phone.",
            ],
          },
          {
            title: "What it does",
            list: [
              "Real reflow: the window lives on a hidden screen shaped like your phone, so the app lays itself out again to fit.",
              "Touch: tap, scroll, long press for right-click, and drag.",
              "Keyboard: your phone's keyboard, plus a row with Esc, Tab, Ctrl, Alt and Shift that can stay held down.",
              "Split screen: two windows at once, snapping to a third, a half or two thirds.",
              "App switcher and clipboard: move between windows, and copy and paste both ways.",
              "Sound: streamed with the picture and kept in time with it.",
            ],
          },
          {
            title: "How it works",
            text: [
              "A server written in Go runs on the PC. It asks the Hyprland window manager for a hidden screen the size of the phone and moves the window there. Small helpers written in C talk to Wayland directly to capture that screen and to send touches and key presses back.",
              "The graphics card compresses the picture to H.264 video, and it travels over a WebSocket to a Flutter app with its own video player written in Kotlin.",
              "The connection only works over a private Tailscale network, and a phone is paired by scanning a QR code. When you're done, or if something crashes, each window goes back to where it was on the desktop.",
            ],
          },
          {
            title: "Where it stands",
            text: [
              "It works end to end on an Android emulator. Testing on a real phone is the next step.",
            ],
          },
        ],
        gallery: [
          {
            src: "projects/zdesk.webp",
            alt: "Three ZDesk screens: a right-click menu, the phone keyboard with extra keys, and a desktop app filling the phone",
            caption:
              "PC apps on the phone: a right-click menu, the keyboard with its extra keys, and an app filling the screen. Taken on an Android emulator.",
          },
          {
            src: "projects/zdesk-split.webp",
            alt: "Two terminal windows side by side with a blue divider between them",
            caption: "Split screen on a wider display, with a divider you can drag.",
          },
        ],
      },
      {
        slug: "vod-analyzer",
        name: "VOD Analyzer",
        summary: "Measures how THE FINALS pros aim, straight from their videos.",
        intro:
          "A computer vision pipeline that finds each spray in a match video, measures recoil control and flicks, and builds a report with clips.",
        tags: ["Python", "OpenCV", "NumPy", "FFmpeg"],
        builtWith: ["Python", "OpenCV", "NumPy", "SciPy", "FFmpeg", "yt-dlp"],
        image: {
          src: "projects/vod-analyzer-recoil.webp",
          alt: "A player firing the SHAK-50 in THE FINALS, with their hand movement drawn shot by shot on the right and a graph of gun kick, hand and aim below",
          caption:
            "One 20-shot SHAK-50 spray. On the right, the path the player's hand took, one dot per shot. Below, how far the gun kicked up, how far the hand pulled down and where the aim ended up. The hand movement is worked out from how the view moves.",
        },
        status: "In progress",
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "Started", value: "2026" },
          { label: "Input", value: "Public match recordings" },
        ],
        sections: [
          {
            title: "The question",
            text: [
              "What do the best players in THE FINALS do differently with their aim? You can't get at their mouse data, but hours of their matches are online as video. This project pulls the numbers out of the picture itself.",
            ],
          },
          {
            title: "How it works",
            list: [
              "Find the fights: sample the stream, read which weapon is on screen and keep only the useful stretches.",
              "Read the ammo: match the counter against templates on every frame, so each shot gets an exact time.",
              "Track the camera: measure how far the view moves between frames with optical flow, at 60 frames a second.",
              "Group the shots: join them into sprays and work out recoil control and flicks for each one.",
              "Split the recoil: separate the gun's kick from the hand's correction, and draw the hand's path beside the player's screen.",
              "Follow the target: use the enemy health bar and hit markers to tell where the aim should have been.",
              "Compare: turn pixels into degrees, run the statistics and build a report with charts and clips.",
            ],
          },
          {
            title: "What made it hard",
            text: [
              "Every stream looks different. Players use their own resolutions, stretched screens and fields of view, so the counter is a different size and a pixel means a different angle. The program corrects for each layout, and uses the in-game compass to work out how many degrees a pixel is worth.",
              "Fast turns blur the picture just when the measurement matters most, so a second pass with a method that copes better with blur goes back over those moments. Hit detection is checked against each stream for false alarms before its numbers are used.",
            ],
          },
          {
            title: "Where it stands",
            text: [
              "It's set up for eight weapons and writes a web page report with charts and clips.",
            ],
          },
        ],
      },
      {
        slug: "snazzy",
        name: "SnazZy",
        summary: "An offline e-reader for your own books.",
        intro:
          "Reads EPUB and TXT files with bookmarks, highlights, themes and an optional page curl. There's no account, and everything stays on the device.",
        tags: ["Flutter", "Dart", "SQLite"],
        builtWith: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite"],
        image: {
          src: "projects/snazzy-app.webp",
          alt: "Three SnazZy screens: a library of classic books, and a page of Alice's Adventures in Wonderland in the paper and dark themes",
          caption: "The library, and a page in the paper and dark themes, with public-domain books.",
        },
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "Runs on", value: "Android" },
          { label: "Size", value: "About 17,900 lines of Dart" },
        ],
        sections: [
          {
            title: "What it is",
            text: [
              "SnazZy opens the books you already have. There's no account and no store, nothing is uploaded, and nothing needs the internet.",
            ],
          },
          {
            title: "What it does",
            list: [
              "Library: a grid or list of your books, with search, sorting and a filter for what you're reading.",
              "Two ways to read: turn pages or scroll straight through.",
              "Your layout: themes, fonts, margins and a two-page spread on wide screens.",
              "Page turns: an optional 3D page curl, or the volume keys.",
              "Notes: bookmarks, highlights and notes, saved with each book.",
            ],
          },
          {
            title: "How it's built",
            text: [
              "The app is Flutter, with books, reading positions and notes kept in a SQLite database on the device. EPUB books are really small websites inside a zip file, so pages are drawn in an embedded web view that the app controls.",
              "This is the second version. The first was written in Kotlin, and I rebuilt it in Flutter.",
            ],
          },
        ],
        gallery: [
          {
            src: "projects/snazzy-spread.webp",
            alt: "SnazZy's library beside Alice's Adventures in Wonderland open as a two-page spread",
            caption: "On a wide screen, a book opens as a two-page spread.",
          },
        ],
      },
      {
        slug: "linux-desktop",
        name: "Linux Desktop",
        summary: "A 70s-terminal desktop across three monitors.",
        intro:
          "Custom panels for Hyprland: a block clock over a drawn sunset, live system stats, and a music player with a spectrum and mixer.",
        tags: ["Python", "GTK", "Hyprland", "Arch Linux"],
        builtWith: [
          "Python",
          "GTK 3",
          "Cairo",
          "NumPy",
          "C++",
          "Hyprland",
          "Waybar",
          "PipeWire",
          "Arch Linux",
        ],
        image: {
          src: "projects/desktop.webp",
          alt: "A black desktop with a large block clock over a line-drawn sun and grid",
          caption: "The clock scene on the main monitor.",
        },
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "Runs on", value: "Arch Linux with Hyprland" },
          { label: "Screens", value: "Three, one of them upright" },
        ],
        sections: [
          {
            title: "The idea",
            text: [
              "One look across the whole computer, like a terminal from the 1970s: black, warm beige and drawn in lines. I wrote the panels myself to get it.",
            ],
          },
          {
            title: "The panels",
            list: [
              "Clock: big block digits over a sun and a grid that fades toward the horizon.",
              "Desk panel: a line-drawn globe you can spin, world clocks, and live CPU, memory, graphics, network and disk use.",
              "Side panel: a music player with a spectrum and mixer, temperatures, core clocks, connection delay and a rotating quote.",
              "Chance: a coin and dice that flip and roll as wireframes.",
            ],
          },
          {
            title: "How it's built",
            text: [
              "The panels are Python programs that draw every frame themselves with GTK and Cairo. They sit on their own layer behind the windows, so they behave like a wallpaper you can click.",
              "For the bar along the top I changed Waybar, a C++ program, and added sliders to it.",
            ],
          },
        ],
        gallery: [
          {
            src: "projects/desktop-panel.webp",
            alt: "The side panel with a music player, temperatures, core clocks, disk use and a coin flip",
            caption: "The side panel.",
          },
          {
            src: "projects/desktop-chance.webp",
            alt: "Steps of a wireframe coin flipping and dice rolling",
            caption: "Coin flips and dice rolls, frame by frame.",
          },
        ],
        links: [
          { label: "My Waybar version on GitHub", href: "https://github.com/Zero-Zax/Waybar" },
        ],
      },
      {
        slug: "botathan",
        name: "Botathan",
        summary: "An advanced bot for automating tasks.",
        intro:
          "An automation bot that streamlines product selection across multiple platforms, with AI built in and Discord as its interface.",
        tags: ["Discord", "AI"],
        image: { src: "projects/botathan.webp", alt: "Botathan's Discord profile" },
        fit: "contain",
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "Source", value: "Closed" },
        ],
        sections: [
          {
            title: "What it does",
            text: [
              "Botathan takes the repeated work out of choosing products. It works across several platforms, uses AI to help with the selection, and is run through a Discord bot.",
            ],
          },
        ],
      },
      {
        slug: "this-website",
        name: "This Website",
        summary: "The portfolio site you are currently viewing.",
        intro:
          "Built with Preact and Tailwind, in the same cream and black as my desktop, with a layout that fits phones and a dark mode.",
        tags: ["TypeScript", "Preact", "Tailwind"],
        builtWith: ["TypeScript", "Preact", "Tailwind", "Vite", "GitHub Actions"],
        image: {
          src: "projects/website.webp",
          alt: "This site's home page in cream and black, with a photo of Zack Kingston and the SEIZE project below",
          caption: "The home page in its light theme.",
        },
        show: "top",
        facts: [
          { label: "Type", value: "Personal project" },
          { label: "First version", value: "2025" },
          { label: "Hosted on", value: "GitHub Pages" },
        ],
        sections: [
          {
            title: "The look",
            text: [
              "The cream, the black and the main font come straight from the settings of my Linux desktop, where the same colors run through the bar, the terminal and the code editor. Corners are square and lines are thin.",
            ],
          },
          {
            title: "How it's built",
            text: [
              "The first version ran on a server with Deno Fresh. This one is a set of plain files: every page is written out ahead of time, so it shows up right away and works before any script has loaded.",
              "Changes go live by themselves. When I push to GitHub, it checks the code, builds the pages and publishes them.",
            ],
          },
        ],
        links: [
          {
            label: "Source on GitHub",
            href: "https://github.com/Zero-Zax/zero-zax.github.io",
          },
        ],
        gallery: [
          {
            src: "projects/website-dark.webp",
            alt: "The same home page in black with cream text",
            caption: "The same page in the dark theme.",
          },
        ],
      },
    ],
  },
  {
    title: "Class projects",
    projects: [
      {
        slug: "github-project-crawler",
        name: "GitHub Project Crawler",
        summary: "A command-line tool that collects and ranks GitHub projects.",
        intro:
          "Searches GitHub and saves each project's stars, forks, language and size. An offline mode filters, sorts and ranks them, then exports to JSON or CSV.",
        tags: ["C++20", "CMake", "GoogleTest"],
        builtWith: ["C++20", "CMake", "Clang", "GoogleTest", "cpp-httplib", "nlohmann/json"],
        image: {
          src: "projects/crawler.webp",
          alt: "Class diagram: a crawler system that owns one source, uses an analyzer and owns many sinks",
          caption: "The main parts and how they connect.",
        },
        show: "top",
        facts: [
          { label: "Type", value: "Solo project" },
          { label: "Class", value: "Modern C++, Utah State University" },
          { label: "Made in", value: "Fall 2026" },
          { label: "Tests", value: "26 passing" },
        ],
        sections: [
          {
            title: "What it does",
            text: [
              "The first mode asks GitHub's search for up to 100 repositories and saves them to a file. The second works offline on that file: it loads the repositories, filters by stars or language, sorts them, keeps the top few and exports exactly what it shows.",
            ],
          },
          {
            title: "Sample run",
            output: `$ github_crawler analyze --min-stars 1000 --top 5

Repositories loaded: 100
Filter: stars >= 1000
Sort: stars (descending)

OWNER/NAME                               STARS   FORKS
codecrafters-io/build-your-own-x        550858   51727
sindresorhus/awesome                    512840   37193
public-apis/public-apis                 484749   53554
freeCodeCamp/freeCodeCamp               456566   47857
EbookFoundation/free-programming-books  398214   66872

Selected repositories: 5
Exported to: selected.json`,
          },
          {
            title: "How it's built",
            text: [
              "The program only knows about two ideas: a source that repositories come from, and a sink that results go to. GitHub and a saved file are both sources. The table, the list, JSON and CSV are all sinks. Adding a new format means writing one class, and nothing else changes.",
              "It also makes the program easy to test, because a test can hand it a source with made-up data and never touch the network. Ties are always broken the same way, so the same file gives the same answer every time.",
            ],
          },
        ],
      },
      {
        slug: "sidequest",
        name: "SideQuest",
        summary: "An app for finding small adventures and people to join you.",
        intro:
          "A user experience project. My team designed the prototype, watched people use it and redesigned it from what we learned.",
        tags: ["Figma", "User research"],
        builtWith: ["Figma", "Think-aloud studies", "Interviews", "Affinity mapping"],
        image: {
          src: "projects/sidequest.webp",
          alt: "Three SideQuest screens: a map of nearby quests, the Explore radar and a quest's page",
          caption: "Nearby quests, Explore and a quest's page, from our redesigned Figma prototype.",
        },
        status: "Team project",
        stats: [
          { value: "4", label: "study sessions" },
          { value: "21", label: "problems found" },
          { value: "14", label: "design changes" },
        ],
        facts: [
          { label: "Type", value: "Team project" },
          { label: "Class", value: "User experience, Utah State University" },
          { label: "Made in", value: "Fall 2026" },
        ],
        sections: [
          {
            title: "The idea",
            text: [
              "Trying something new is easier when it's close, free and you're not alone. SideQuest shows small activities near you, called quests: a run in the park, a photo walk, a board game night. Join one, show up, earn points and find a crew to keep doing it with.",
              "We left out the endless feed on purpose. The app opens on a map of what's nearby.",
            ],
          },
          {
            title: "What we learned",
            text: [
              "We ran four sessions where people used the prototype while thinking out loud, followed by a short interview. Sorting our notes gave us 21 problems in seven themes.",
            ],
          },
          {
            title: "What we changed",
            list: [
              "Explore: moved to the middle of the bar, where it's easy to reach.",
              "Joining: a plain Join button replaced a slider.",
              "Trust: each quest now shows who's going, who the host is and what the Verified badge means.",
              "Dead ends: every screen that led nowhere now goes somewhere or is gone.",
            ],
          },
        ],
        gallery: [
          {
            src: "projects/sidequest-add.webp",
            alt: "Three screens for adding a quest: choose how to start, fill in the details, review and post",
            caption: "Adding a quest, from a flyer or by hand.",
          },
          {
            src: "projects/sidequest-guide.webp",
            alt: "A list of nearby quests next to a beginner's guide card for bouldering",
            caption: "The list view, and a short guide for someone brand new to a hobby.",
          },
        ],
      },
      {
        slug: "codepop",
        name: "CodePop",
        summary: "Order a custom soda ahead and pick it up from a locked box.",
        intro:
          "A phone app where you build a drink, pay, and get a box number and code for pickup. Behind it, every store runs its own server.",
        tags: ["React Native", "Django", "PostgreSQL"],
        builtWith: [
          "React Native",
          "Expo",
          "Django",
          "PostgreSQL",
          "Docker",
          "Stripe",
          "scikit-learn",
          "PyTorch",
        ],
        image: {
          src: "projects/codepop.webp",
          alt: "Two CodePop screens: customizing a drink, with sizes and sodas to pick, and the drink menu",
          caption: "Customizing a drink, and the drink menu.",
        },
        status: "Team project",
        stats: [
          { value: "6", label: "people on the team" },
          { value: "641", label: "server tests" },
        ],
        facts: [
          { label: "Type", value: "Team project" },
          { label: "Class", value: "Software engineering, Utah State University" },
          { label: "Made in", value: "Fall 2026" },
        ],
        sections: [
          {
            title: "What it does",
            text: [
              "Pick a size and a soda, add syrups and extras, choose your ice and pay. The store starts making the drink when you're close, so it's fresh when you get there, and a code opens the box it's waiting in.",
              "You can also let the app suggest a drink from what you like, save favorites, rate what you had, and order as a guest. Store managers get their own side, with orders, stock, supplies and sales.",
            ],
          },
          {
            title: "My part",
            list: [
              "The drink menu and the screen for customizing a drink.",
              "The AI drink suggestions.",
              "Revenue and performance, and store settings.",
              "A rebuild of the admin dashboard.",
              "The ordering guide and FAQs in the user manual.",
            ],
          },
          {
            title: "How it's built",
            text: [
              "There is no central server. Each store and each supply hub runs its own, with its own database, and they talk to each other directly with signed messages. If one goes down, the others keep selling. Your account is copied between them, so you can sign in at any store.",
              "Stores and hubs run the same code and become one or the other through settings. One command starts a whole small network, a hub and two stores, on a laptop.",
            ],
          },
          {
            title: "What we learned",
            text: [
              "Getting separate servers to agree was the hardest part, because the worst bugs only showed up when two of them disagreed. Starting the whole network with one command is what made those bugs possible to catch.",
              "We also kept every test in one enormous file, and merges quietly broke some of them for weeks. Next time the tests get split up early and run on every change.",
            ],
          },
        ],
      },
    ],
  },
];

export const allProjects: Project[] = [
  featured,
  ...groups.flatMap((group) => group.projects),
];
