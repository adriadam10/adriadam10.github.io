// All the icons of the tags in one file, so that the browser downloads each
// drawing once however many tags use it: `<use href="/tags.svg#rust">`.
import type { APIRoute } from "astro";

const files = import.meta.glob<string>("/src/assets/icons/tags/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

const symbols = Object.entries(files).map(([path, svg]) => {
  const id = path.split("/").pop()!.replace(".svg", "");
  const [, attributes, body] = /<svg([^>]*)>(.*)<\/svg>/s.exec(svg)!;
  const kept = attributes.replace(
    /\s(xmlns|width|height|class|role)="[^"]*"/g,
    ""
  );
  const fill = /\sfill=/.test(kept) ? "" : ' fill="currentColor"';
  return `<symbol id="${id}"${kept}${fill}>${body}</symbol>`;
});

export const GET: APIRoute = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>`,
    { headers: { "Content-Type": "image/svg+xml" } }
  );
