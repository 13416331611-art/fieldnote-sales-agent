export type SearchResult = { title: string; url: string; snippet: string; publishedAt?: string };
export interface SearchProvider { readonly name: string; search(query: string, limit?: number): Promise<SearchResult[]>; }
export type LlmUsage = { inputTokens?: number; outputTokens?: number; cost?: number };
export interface LlmProvider { readonly name: string; generateStructured<T>(input: { system: string; prompt: string; schemaName: string }): Promise<{ value: T; usage?: LlmUsage }>; }
