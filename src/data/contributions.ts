import type { Project } from "./projects";

type Contribution = Pick<
  Project,
  "repo" | "description" | "console" | "topic" | "tech"
>;

/** What each project is and what I did in it. */
const entries: Contribution[] = [
  {
    repo: "tangerineturtle1/Faceship",
    description:
      "Super Mario Galaxy 2 on PC. Mods, Steam set-up, Linux fixes and CI.",
    console: "Wii",
    topic: "Game port",
    tech: ["Rust", "Vulkan"],
  },
  {
    repo: "prjoni99/smo-recomp",
    description: "Super Mario Odyssey on PC. The Linux port.",
    console: "Switch",
    topic: "Game port",
    tech: ["C"],
  },
  {
    repo: "jumpserver/luna",
    description: "Workspace of the JumpServer bastion. Its database client.",
    topic: "Self-hosting",
    tech: ["TypeScript"],
  },
  {
    repo: "hi-otto/strava-ride-insights",
    description: "Cycling heatmaps from Strava. Docker, tests and Spanish.",
    topic: "Web app",
    tech: ["TypeScript", "Docker"],
  },
  {
    repo: "stonith404/pingvin-share",
    description: "Self-hosted file sharing. The container without root.",
    topic: "Self-hosting",
    tech: ["TypeScript", "Docker"],
  },
  {
    repo: "alebupal/tvspy",
    description: "Monitor for TVHeadend servers. Docker, CI and image cache.",
    topic: "Self-hosting",
    tech: ["TypeScript", "Docker"],
  },
  {
    repo: "minerva-archive/worker",
    description:
      "Distributed archiving worker. A smaller image, published by CI.",
    topic: "Tool",
    tech: ["Python", "Docker"],
  },
  {
    repo: "cturra/docker-ntp",
    description: "Time server in a container. No needless DNS lookups.",
    topic: "Networking",
    tech: ["Shell", "Docker"],
  },
  {
    repo: "marcopiovanello/qb_tracker_updater",
    description: "Tracker list updater for qBittorrent. Docker support.",
    topic: "Self-hosting",
    tech: ["Go", "Docker"],
  },
  {
    repo: "Cardoso222/cr3-to-jpg",
    description: "Bulk converter of CR3 photos. File extension handling.",
    topic: "Tool",
    tech: ["JavaScript"],
  },
];

/** Projects of others with merged pull requests of mine, linked to them. */
export const contributions: Project[] = entries.map(entry => ({
  ...entry,
  name: entry.repo.split("/")[1],
  role: "Contributor",
  url: `https://github.com/${entry.repo}/pulls?q=is%3Apr+author%3Aadriadam10+is%3Amerged`,
}));
