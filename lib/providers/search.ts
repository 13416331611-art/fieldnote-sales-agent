import type { SearchProvider, SearchResult } from "./types";

export class DemoSearchProvider implements SearchProvider {
  readonly name = "demo";
  async search(): Promise<SearchResult[]> { return []; }
}

export class BraveSearchProvider implements SearchProvider {
  readonly name = "brave";
  constructor(private readonly apiKey: string) {}
  async search(query: string, limit = 10): Promise<SearchResult[]> {
    const url = new URL("https://api.search.brave.com/res/v1/web/search");
    url.searchParams.set("q", query); url.searchParams.set("count", String(Math.min(limit, 20)));
    const response = await fetch(url, { headers: { Accept: "application/json", "X-Subscription-Token": this.apiKey }, signal: AbortSignal.timeout(15_000) });
    if (!response.ok) throw new Error(`Search provider returned ${response.status}`);
    const body = await response.json() as { web?: { results?: { title: string; url: string; description: string }[] } };
    return (body.web?.results ?? []).map((item) => ({ title: item.title, url: item.url, snippet: item.description }));
  }
}

export function createSearchProvider(): SearchProvider {
  const provider = process.env.SEARCH_PROVIDER ?? "demo";
  if (provider === "demo") return new DemoSearchProvider();
  const key = process.env.SEARCH_API_KEY;
  if (!key) throw new Error(`SEARCH_API_KEY is required for ${provider} search`);
  if (provider === "brave") return new BraveSearchProvider(key);
  throw new Error(`Unsupported search provider: ${provider}`);
}
