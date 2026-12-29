import type { Console, Role, Tag, Tech, Topic } from "./tags";

export interface Project {
  name: string;
  /** GitHub "owner/name"; stars and downloads are read from it at build time. */
  repo: string;
  /** Where its name links to; the repo by default. */
  url?: string;
  description: string;
  role: Role;
  console?: Console;
  topic: Topic;
  tech: Tech[];
  /** Own logo in `public/logos/`, or an icon of `src/assets/icons/projects/`. */
  image?: { logo: string } | { icon: string };
  /** Show the total downloads of its releases. */
  downloads?: boolean;
}

export interface ProjectGroup {
  title: string;
  /** Address of its page: `/projects/<slug>/`. */
  slug: string;
  projects: Project[];
}

export const projectTags = (project: Project): Tag[] => [
  project.role,
  ...(project.console ? [project.console] : []),
  project.topic,
  ...project.tech,
];

export const projectUrl = (project: Project) =>
  project.url ?? `https://github.com/${project.repo}`;

export const featured: Project = {
  name: "mkw-recomp",
  repo: "adriadam10/mkw-recomp",
  description:
    "Mario Kart World, a Nintendo Switch 2 game, recompiled into a native program for Linux and Windows. The console's machine code is translated to C ahead of time and its graphics run on Vulkan, so there is no emulator. You bring your own copy of the game.",
  role: "Creator",
  console: "Switch 2",
  topic: "Game port",
  tech: ["C", "Vulkan"],
  image: { logo: "mkw-recomp.svg" },
  downloads: true,
};

export const groups: ProjectGroup[] = [
  {
    title: "Game ports",
    slug: "ports",
    projects: [
      {
        name: "layton-recomp",
        repo: "adriadam10/layton-recomp",
        description:
          "Professor Layton vs. Phoenix Wright (Nintendo 3DS) running natively on Windows and Linux, with its own Vulkan renderer.",
        role: "Creator",
        console: "3DS",
        topic: "Game port",
        tech: ["C++", "Vulkan"],
        image: { logo: "layton-recomp.svg" },
      },
      {
        name: "lo12-recomp",
        repo: "adriadam10/lo12-recomp",
        description:
          "Mario & Sonic at the London 2012 Olympic Games (Wii) running natively on Windows and Linux, its code translated to Rust ahead of time.",
        role: "Creator",
        console: "Wii",
        topic: "Game port",
        tech: ["Rust", "Vulkan"],
        image: { logo: "lo12-recomp.svg" },
      },
      {
        name: "sluggers-recomp",
        repo: "adriadam10/sluggers-recomp",
        description:
          "Mario Super Sluggers (Wii) running natively on Windows and Linux, played with buttons alone on a keyboard or a gamepad.",
        role: "Creator",
        console: "Wii",
        topic: "Game port",
        tech: ["Rust", "Vulkan"],
        image: { logo: "sluggers-recomp.svg" },
      },
      {
        name: "snowbros-recomp",
        repo: "adriadam10/snowbros-recomp",
        description:
          "Snow Bros. (arcade) running natively on Windows and Linux, with its picture and sound native too, compared with MAME picture by picture.",
        role: "Creator",
        console: "Arcade",
        topic: "Game port",
        tech: ["C++", "SDL 3"],
        image: { logo: "snowbros-recomp.svg" },
      },
      {
        name: "toki-recomp",
        repo: "adriadam10/toki-recomp",
        description:
          "Toki (arcade) running natively on Windows and Linux, with a wide picture and more pictures a second if you want them.",
        role: "Creator",
        console: "Arcade",
        topic: "Game port",
        tech: ["C++", "SDL 3"],
        image: { logo: "toki-recomp.svg" },
      },
      {
        name: "AnyPS5",
        repo: "boykopovar/AnyPS5",
        description:
          "Converts PS5 executables to run natively on Linux and Windows.",
        role: "Maintainer",
        console: "PS5",
        topic: "Game port",
        tech: ["C++"],
        image: { icon: "cpu" },
      },
      {
        name: "SavageWindRecomp",
        repo: "Revivedx/SavageWindRecomp",
        description:
          "The Legend of Zelda: Breath of the Wild (Switch) as a native PC program. I work on its Vulkan performance and Linux build.",
        role: "Contributor",
        console: "Switch",
        topic: "Game port",
        tech: ["C", "Vulkan"],
        image: { logo: "savagewind.svg" },
      },
    ],
  },
  {
    title: "Port modules",
    slug: "port-modules",
    projects: [
      {
        name: "recomp-menu",
        repo: "adriadam10/recomp-menu",
        description:
          "The launcher and pause menu for native ports of console games, so that each port does not have to write its own.",
        role: "Creator",
        topic: "Game port",
        tech: ["C++", "SDL 3", "Dear ImGui"],
        image: { icon: "device-gamepad-2" },
      },
      {
        name: "recomp-update",
        repo: "adriadam10/recomp-update",
        description:
          "The self-update of native ports of console games: it finds a new release on GitHub, checks it and puts it in place.",
        role: "Creator",
        topic: "Game port",
        tech: ["Rust"],
        image: { icon: "refresh-dot" },
      },
      {
        name: "recomp-wii",
        repo: "adriadam10/recomp-wii",
        description:
          "What native ports of Wii games share: a recompiler from PowerPC to Rust, and the console's system, graphics, sound and controllers, on FaceShip's base.",
        role: "Creator",
        console: "Wii",
        topic: "Game port",
        tech: ["Rust", "Vulkan"],
        image: { icon: "stack-2" },
      },
      {
        name: "recomp-arcade",
        repo: "adriadam10/recomp-arcade",
        description:
          "What native ports of arcade games share: a translator from the 68000 to C++, sounds made into files, the program and its set-up, and the tests against MAME.",
        role: "Creator",
        console: "Arcade",
        topic: "Game port",
        tech: ["C++", "SDL 3"],
        image: { icon: "arcade" },
      },
      {
        name: "recomp-template",
        repo: "adriadam10/recomp-template",
        description:
          "An empty native port of a console game to start from, with the launcher, the set-up, mods, updates, packages and CI for Linux and Windows done.",
        role: "Creator",
        topic: "Game port",
        tech: ["C++", "Python", "SDL 3", "GitHub Actions"],
        image: { icon: "template" },
      },
    ],
  },
  {
    title: "Infrastructure",
    slug: "infrastructure",
    projects: [
      {
        name: "deploy-ci",
        repo: "adriadam10/deploy-ci",
        description:
          "A small Alpine image for CI jobs that deploy over SSH. It rebuilds itself when Alpine publishes updates.",
        role: "Creator",
        topic: "CI",
        tech: ["Docker", "GitHub Actions"],
        image: { icon: "brand-docker" },
      },
      {
        name: "claude-code-ci",
        repo: "adriadam10/claude-code-ci",
        description:
          "An image for CI jobs that run Claude Code unattended, rebuilt on every new release.",
        role: "Creator",
        topic: "CI",
        tech: ["Docker", "GitHub Actions"],
        image: { icon: "brand-docker" },
      },
      {
        name: "xdp-dns-evadeproxy",
        repo: "Oihalitz/xdp-dns-evadeproxy",
        description:
          "A DNS proxy that gets around the IP blocks of internet providers.",
        role: "Contributor",
        topic: "Networking",
        tech: ["Rust", "Docker"],
        image: { icon: "world-bolt" },
      },
    ],
  },
];
