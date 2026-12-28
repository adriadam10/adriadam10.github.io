// Every tag a project can carry, by kind, with its colour and its
// icon in `src/assets/icons/tags/`. Languages use the colour GitHub gives them. The text is mixed with the page's own colour, so
// any value here stays readable in light and dark.
export const facets = {
  role: {
    title: "Role",
    tags: {
      Creator: { color: "#0f9d7e", icon: "creator" },
      Maintainer: { color: "#e08a00", icon: "maintainer" },
      Contributor: { color: "#3f7ff0", icon: "contributor" },
    },
  },
  console: {
    title: "Console",
    tags: {
      "Switch 2": { color: "#e60012", icon: "switch" },
      Switch: { color: "#ff5a4f", icon: "switch" },
      "3DS": { color: "#c9366b", icon: "3ds" },
      Wii: { color: "#009ac7", icon: "wii" },
      PS5: { color: "#2a62d9", icon: "playstation" },
      Arcade: { color: "#c2851a", icon: "arcade" },
    },
  },
  topic: {
    title: "Type",
    tags: {
      "Game port": { color: "#8a5cf0", icon: "game-port" },
      CI: { color: "#2088ff", icon: "ci" },
      Networking: { color: "#00a0a0", icon: "networking" },
      "Self-hosting": { color: "#5a9e2f", icon: "self-hosting" },
      "Web app": { color: "#d0587e", icon: "web-app" },
      Tool: { color: "#8c8c8c", icon: "tool" },
    },
  },
  tech: {
    title: "Technology",
    tags: {
      C: { color: "#808080", icon: "c" },
      "C++": { color: "#f34b7d", icon: "cpp" },
      Rust: { color: "#c8794b", icon: "rust" },
      Go: { color: "#00add8", icon: "go" },
      Python: { color: "#3572a5", icon: "python" },
      TypeScript: { color: "#3178c6", icon: "typescript" },
      JavaScript: { color: "#c9b500", icon: "javascript" },
      Shell: { color: "#6fbf2c", icon: "shell" },
      Vulkan: { color: "#c22a2f", icon: "vulkan" },
      "SDL 3": { color: "#1f8fc0", icon: "sdl" },
      "Dear ImGui": { color: "#7a8ba0", icon: "imgui" },
      Docker: { color: "#2496ed", icon: "docker" },
      "GitHub Actions": { color: "#5b7fd6", icon: "github-actions" },
    },
  },
} as const;

export type Facet = keyof typeof facets;
type TagOf<F extends Facet> = keyof (typeof facets)[F]["tags"];

export type Role = TagOf<"role">;
export type Console = TagOf<"console">;
export type Topic = TagOf<"topic">;
export type Tech = TagOf<"tech">;
export type Tag = Role | Console | Topic | Tech;

const looks: Record<string, { color: string; icon: string }> = Object.assign(
  {},
  ...Object.values(facets).map(({ tags }) => tags)
);
export const tagLook = (tag: Tag) => looks[tag];

/** The page of all projects, filtered by one tag. */
export const tagUrl = (tag: Tag) =>
  `/projects/all/?${new URLSearchParams({ tag })}`;
