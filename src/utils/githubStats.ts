// Stars and downloads of a repo, read from the GitHub API while the site
// builds: what the page shows until `src/scripts/liveStats.ts` has the current
// figures, and what stays if GitHub does not answer the visitor. GITHUB_TOKEN is optional and only raises the rate limit. If GitHub
// does not answer, the figures are left out rather than breaking the build.
export interface RepoStats {
  stars?: number;
  downloads?: number;
}

interface Release {
  assets: { download_count: number }[];
}

const cache = new Map<string, Promise<RepoStats>>();

async function api<T>(path: string): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/repos/${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as T;
}

async function countDownloads(repo: string): Promise<number> {
  let total = 0;
  for (let page = 1; ; page++) {
    const releases = await api<Release[]>(
      `${repo}/releases?per_page=100&page=${page}`
    );
    for (const { assets } of releases)
      for (const asset of assets) total += asset.download_count;
    if (releases.length < 100) return total;
  }
}

async function load(repo: string, downloads: boolean): Promise<RepoStats> {
  try {
    const [info, total] = await Promise.all([
      api<{ stargazers_count: number }>(repo),
      downloads ? countDownloads(repo) : undefined,
    ]);
    return { stars: info.stargazers_count, downloads: total };
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn(`GitHub stats of ${repo} left out: ${error}`);
    return {};
  }
}

export function getRepoStats(
  repo: string,
  downloads = false
): Promise<RepoStats> {
  const key = `${repo}:${downloads}`;
  const stats = cache.get(key) ?? load(repo, downloads);
  cache.set(key, stats);
  return stats;
}
