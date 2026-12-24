# adriadam10.github.io

My personal site: who I am, my projects and a blog. Live at <https://adriadam10.github.io>.

Built with [Astro](https://astro.build) on top of the [AstroPaper](https://github.com/satnaing/astro-paper) theme, and
published to GitHub Pages by GitHub Actions on every push to `main`.

## Write a post

1. Copy `src/content/posts/_template.md` to `src/content/posts/my-post.md`. The file name becomes the address:
   `/posts/my-post/`.
2. Fill in the header, write the text in Markdown and set `lang` to `en` or `es`.
3. Remove `draft: true` and push.

Files whose name starts with `_`, and posts with `draft: true`, are never published. The Blog entry of the menu appears
with the first published post.

## Change the rest

| What                       | Where                        |
| -------------------------- | ---------------------------- |
| Projects                   | `src/data/projects.ts`       |
| Contributions              | `src/data/contributions.ts`  |
| Tags, colours and icons    | `src/data/tags.ts`           |
| Technologies in About      | `src/data/skills.ts`         |
| About page                 | `src/content/pages/about.md` |
| Name, description, contact | `astro-paper.config.ts`      |
| Colours                    | `src/styles/theme.css`       |

The visitor's browser asks GitHub for the current stars and downloads. Those of the last build, at most a day old, are
shown until it answers, or if it does not.

## Run it locally

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # type check, build and search index
```

## License

The code is MIT, see [LICENSE](LICENSE) (AstroPaper, by Sat Naing). The posts are mine: please ask before republishing them.
