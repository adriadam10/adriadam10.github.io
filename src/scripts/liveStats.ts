// Puts the current stars and downloads in the page, asked to GitHub by the
// visitor's browser. All the stars come in one request. The answers are kept
// for a few minutes, because GitHub limits the requests without an account
// (10 searches a minute, 60 of the rest an hour). If it does not answer, the
// figures of the last build stay.
import { formatCount, MIN_STARS } from "@/utils/formatCount";

const FRESH = 5 * 60 * 1000;
const key = (kind: string, repo: string) => `${kind}:${repo.toLowerCase()}`;

function recall(id: string): number | undefined {
  try {
    const { value, at } = JSON.parse(sessionStorage.getItem(id) ?? "");
    return Date.now() - at < FRESH ? value : undefined;
  } catch {
    return undefined;
  }
}

function remember(id: string, value: number) {
  try {
    sessionStorage.setItem(id, JSON.stringify({ value, at: Date.now() }));
  } catch {
    // Storage is off or full: the next page asks again.
  }
}

async function api<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com/${path}`, {
    headers: { Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

function show(element: HTMLElement, value: number, min = 0) {
  element.querySelector("[data-value]")!.textContent = formatCount(value);
  element.hidden = value < min;
}

async function updateStars() {
  const elements = [
    ...document.querySelectorAll<HTMLElement>("[data-stars-of]"),
  ];
  const repos = [...new Set(elements.map(e => e.dataset.starsOf ?? ""))];
  const missing = repos.filter(r => recall(key("stars", r)) === undefined);

  if (missing.length > 0) {
    const query = missing.map(repo => `repo:${repo}`).join("+");
    const { items } = await api<{
      items: { full_name: string; stargazers_count: number }[];
    }>(`search/repositories?q=${query}+fork:true&per_page=100`);
    for (const { full_name, stargazers_count } of items)
      remember(key("stars", full_name), stargazers_count);
    // Without storage, straight from the answer.
    const stars = new Map(
      items.map(i => [key("stars", i.full_name), i.stargazers_count])
    );
    for (const element of elements) {
      const value = stars.get(key("stars", element.dataset.starsOf ?? ""));
      if (value !== undefined) show(element, value, MIN_STARS);
    }
  }
  for (const element of elements) {
    const value = recall(key("stars", element.dataset.starsOf ?? ""));
    if (value !== undefined) show(element, value, MIN_STARS);
  }
}

async function updateDownloads(element: HTMLElement) {
  const repo = element.dataset.downloadsOf ?? "";
  const id = key("downloads", repo);
  let total = recall(id);
  if (total === undefined) {
    total = 0;
    for (let page = 1; ; page++) {
      const releases = await api<{ assets: { download_count: number }[] }[]>(
        `repos/${repo}/releases?per_page=100&page=${page}`
      );
      for (const { assets } of releases)
        for (const asset of assets) total += asset.download_count;
      if (releases.length < 100) break;
    }
    remember(id, total);
  }
  show(element, total);
}

export function updateStats() {
  const keep = () => {
    // The figures of the build are already on the page.
  };
  updateStars().catch(keep);
  document
    .querySelectorAll<HTMLElement>("[data-downloads-of]")
    .forEach(element => updateDownloads(element).catch(keep));
}
