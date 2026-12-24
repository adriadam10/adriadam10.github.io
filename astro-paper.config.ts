import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://adriadam10.github.io/",
    title: "adriadam10",
    description:
      "Sysadmin and computer engineer. I port console games to PC and automate whatever I touch twice.",
    author: "Adrià",
    profile: "https://github.com/adriadam10",
    lang: "en",
    timezone: "Europe/Madrid",
    dir: "ltr",
  },
  posts: { perPage: 10, perIndex: 4 },
  features: {
    // The theme follows the system; no manual switch.
    lightAndDarkMode: false,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/adriadam10",
      linkTitle: "adriadam10 on GitHub",
    },
    { name: "mail", url: "mailto:adriadam10@gmail.com", linkTitle: "Send me an email" },
    {
      name: "recomplauncher",
      url: "https://recomplauncher.com/achievements/u/adriadam10",
      linkTitle: "adriadam10 on RecompLauncher",
    },
  ],
});
