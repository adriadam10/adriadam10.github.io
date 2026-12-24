export interface Skill {
  name: string;
  /** Drawing in `src/assets/icons/tags/`. */
  icon: string;
  color: string;
}

/** What the About page says I work with. */
export const skills: { title: string; items: Skill[] }[] = [
  {
    title: "Systems",
    items: [
      { name: "Linux", icon: "linux", color: "#d9a400" },
      { name: "Docker", icon: "docker", color: "#2496ed" },
      { name: "Proxmox", icon: "proxmox", color: "#e57000" },
      { name: "Networking", icon: "networking", color: "#00a0a0" },
      { name: "Grafana", icon: "grafana", color: "#f46800" },
      { name: "Prometheus", icon: "prometheus", color: "#e6522c" },
    ],
  },
  {
    title: "Code",
    items: [
      { name: "Python", icon: "python", color: "#3572a5" },
      { name: "C", icon: "c", color: "#808080" },
      { name: "C++", icon: "cpp", color: "#f34b7d" },
      { name: "Rust", icon: "rust", color: "#c8794b" },
      { name: "Bash", icon: "shell", color: "#6fbf2c" },
      { name: "SQL", icon: "sql", color: "#4f7fc0" },
      { name: "Django", icon: "django", color: "#2f9e6b" },
      { name: "FastAPI", icon: "fastapi", color: "#009688" },
    ],
  },
];
