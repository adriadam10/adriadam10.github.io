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
