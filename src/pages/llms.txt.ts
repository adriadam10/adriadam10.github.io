import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { featured, groups } from "@/data/projects";
import { getPostUrl } from "@/utils/getPostPaths";
import { getSortedPosts } from "@/utils/getSortedPosts";
import config from "@/config";

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const posts = getSortedPosts(await getCollection("posts"));
  const projects = [featured, ...groups.flatMap(group => group.projects)];

  const lines = [
    `# ${config.site.title}`,
    "",
    `> ${config.site.description}`,
    "",
    "## Pages",
    "",
    `- [Projects](${url("projects/")}): everything I work on`,
    `- [Contributions](${url("projects/all/?tag=Contributor")}): projects of others I have contributed to`,
    `- [About](${url("about/")}): who I am`,
    `- [Contact](${url("contact/")}): how to reach me`,
    "",
    "## Projects",
    "",
    ...projects.map(
      p => `- [${p.name}](https://github.com/${p.repo}): ${p.description}`
    ),
    ...(posts.length > 0 ? ["", "## Posts", ""] : []),
    ...posts.map(
      ({ id, filePath, data }) =>
        `- [${data.title}](${url(getPostUrl(id, filePath, config.site.lang))}): ${data.description}`
    ),
  ];
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
