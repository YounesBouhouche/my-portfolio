import { useEffect, useState } from "react";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionsData {
  total: number;
  contributions: GitHubContributionDay[];
}

const CACHE_KEY = "portfolio_github_contributions";
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

interface CacheEntry {
  data: GitHubContributionsData;
  fetchedAt: number;
}

function readCache(): GitHubContributionsData | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry;
    if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
      return parsed.data;
    }
    return null;
  } catch {
    return null;
  }
}

function writeCache(data: GitHubContributionsData): void {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data, fetchedAt: Date.now() })
    );
  } catch {
    // ignore storage errors
  }
}

export function useGitHubContributions(username = "YounesBouhouche") {
  const [data, setData] = useState<GitHubContributionsData | null>(() => readCache());
  const [isLoading, setIsLoading] = useState<boolean>(() => !readCache());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setData(cached);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`
        );
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const json = await res.json();
        const contributions: GitHubContributionDay[] = Array.isArray(json.contributions)
          ? json.contributions
          : [];
        const total =
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : contributions.reduce((acc, d) => acc + (d.count || 0), 0);

        const result: GitHubContributionsData = { total, contributions };
        if (!cancelled) {
          writeCache(result);
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load contributions");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return { data, isLoading, error };
}
